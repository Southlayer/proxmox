/** Explicit polling-based infrastructure observations. @module @southlayer/proxmox/events */
import { waitForOperation } from "../../core/cancellation.js";

import { setTimeout as delay } from "node:timers/promises";
import {
  ProxmoxCancellationError,
  ProxmoxCapacityError,
  throwValidationError,
} from "../../errors.js";
import type { FleetOptions } from "../fleet/types.js";
import type { FleetObservation } from "../fleet/types.js";
import type { EventResource, EventDetailOptions } from "./sources.js";
import { validatePlacementRequest } from "../placement/engine.js";
import { fleetOptions } from "../fleet/validation.js";
import { eventSelection } from "./sources.js";
/** Polling is inferred state comparison, never guaranteed native event delivery. */
export interface InfrastructureEvent {
  /** Observed transition; missing is not confirmed deletion. */ type:
    | "resource-discovered"
    | "resource-missing"
    | "status-changed"
    | "cluster-unavailable"
    | "cluster-available"
    | "source-unavailable"
    | "configuration-changed"
    | "storage-health-changed"
    | "ceph-health-changed"
    | "ha-state-changed"
    | "task-completed"
    | "guest-readiness-observed"
    | "placement-eligibility-changed";
  /** Application cluster ID. */ cluster: string;
  /** Native resource ID when applicable. */ resource?: string;
  /** Native resource category. */ resourceType?: string;
  /** Native observed status, not configuration/guest readiness inference. */ status?: string;
  /** Wall-clock transition observation milliseconds. */ timestamp: number;
  /** This subsystem does not expose a native push subscription. */ provenance: "inferred";
}
/** Explicit bounded subscription controls. */
export interface EventWatchOptions extends FleetOptions, EventDetailOptions {
  /** Poll interval milliseconds, minimum 10; default 2000. */ interval?: number;
  /** Local cancellation only. */ signal?: AbortSignal;
  /** Native categories to compare, default all observed categories. */ resources?: readonly string[];
}
/** Read-only source returns failures explicitly so unavailable clusters never look empty. */
export type EventSource = (
  signal: AbortSignal,
  options: EventWatchOptions,
) => Promise<
  readonly (FleetObservation<EventResource[]> & {
    /** Independently unavailable source scopes. */ unavailableScopes?: readonly string[];
  })[]
>;
/** Demand-driven subscription retaining only previous inventory and a bounded transition batch. */
export class InfrastructureEvents {
  /** Saves an inert source with no polling or background timers. */
  constructor(
    private readonly source: EventSource,
    private readonly lifetime?: AbortSignal,
  ) {}
  /** Starts no I/O until the caller requests next(); backpressure pauses polling after each event. */
  watch(
    options: EventWatchOptions = {},
  ): AsyncIterableIterator<InfrastructureEvent> {
    fleetOptions({
      ...eventSelection(options),
      ...(options.signal ? { signal: options.signal } : {}),
    });
    if (
      options.details !== undefined &&
      (!Array.isArray(options.details) ||
        options.details.some(
          (detail) =>
            ![
              "configuration",
              "storage",
              "ceph",
              "ha",
              "tasks",
              "guest-readiness",
              "placement",
            ].includes(detail),
        ))
    ) {
      throwValidationError("parameters", "format");
    }
    if (
      options.maxGuestReads !== undefined &&
      (!Number.isSafeInteger(options.maxGuestReads) ||
        options.maxGuestReads < 1 ||
        options.maxGuestReads > 10000)
    ) {
      throwValidationError("parameters", "range");
    }
    if (options.placements !== undefined) {
      if (
        !Array.isArray(options.placements) ||
        options.placements.length > 100 ||
        new Set(options.placements.map((query) => query?.id)).size !==
          options.placements.length
      ) {
        throwValidationError("parameters", "type");
      }
      for (const query of options.placements) {
        if (!query || typeof query.id !== "string" || !query.id) {
          throwValidationError("parameters", "format");
        }
        validatePlacementRequest(query.request);
        if (query.request.signal !== undefined) {
          throwValidationError("parameters", "format");
        }
      }
    }
    const { signal: callerSignal, placements, ...settings } = options;
    const placementSnapshots = placements?.map((query) => {
      const { score, eligibility, signal, ...request } = query.request;
      void signal;
      return {
        ...query,
        request: {
          ...structuredClone(request),
          ...(score ? { score } : {}),
          ...(eligibility ? { eligibility } : {}),
        },
        ...(query.policy ? { policy: structuredClone(query.policy) } : {}),
      };
    });
    options = {
      ...structuredClone(settings),
      ...(callerSignal ? { signal: callerSignal } : {}),
      ...(placementSnapshots ? { placements: placementSnapshots } : {}),
    };
    const interval = options.interval ?? 2000;
    if (
      !Number.isSafeInteger(interval) ||
      interval < 10 ||
      interval > 2147483647 ||
      (options.resources !== undefined &&
        (!Array.isArray(options.resources) ||
          options.resources.some((resource) => typeof resource !== "string")))
    ) {
      throwValidationError("parameters", "range");
    }
    const selection = options.resources ? [...options.resources] : undefined;
    const controller = new AbortController();
    const signals = [controller.signal];
    if (options.signal) {
      signals.push(options.signal);
    }
    if (this.lifetime) {
      signals.push(this.lifetime);
    }
    const signal = AbortSignal.any(signals);
    const baseline = new Map<string, Map<string, EventResource>>();
    const unavailableClusters = new Set<string>();
    let pending = false;
    let stopped = false;
    let initialized = false;
    const queue: InfrastructureEvent[] = [];
    const source = this.source;
    /** Clears retained observations and aborts pending local reads/timers. */
    const finish = (): void => {
      stopped = true;
      controller.abort();
      baseline.clear();
      unavailableClusters.clear();
      queue.length = 0;
    };
    return {
      /** Returns this explicit async subscription. */
      [Symbol.asyncIterator]() {
        return this;
      },
      /** Requests one event; no overlapping polls or unbounded observation history. */
      async next(): Promise<IteratorResult<InfrastructureEvent>> {
        if (stopped) {
          return { done: true, value: undefined };
        }
        if (pending) {
          throw new ProxmoxCapacityError();
        }
        pending = true;
        try {
          while (!queue.length) {
            if (signal.aborted) {
              throw new ProxmoxCancellationError();
            }
            if (initialized) {
              await delay(interval, undefined, { signal });
            }
            const observations = await waitForOperation(
              source(signal, options),
              signal,
              controller.signal,
            );
            if (signal.aborted) {
              throw new ProxmoxCancellationError();
            }
            const clusters = new Set(
              observations.map((observation) => observation.cluster),
            );
            for (const cluster of baseline.keys()) {
              if (!clusters.has(cluster)) {
                baseline.delete(cluster);
              }
            }
            for (const cluster of unavailableClusters) {
              if (!clusters.has(cluster)) {
                unavailableClusters.delete(cluster);
              }
            }
            for (const observation of observations) {
              if (!observation.available) {
                unavailableClusters.add(observation.cluster);
                queue.push({
                  type: "cluster-unavailable",
                  cluster: observation.cluster,
                  timestamp: observation.timestamp,
                  provenance: "inferred",
                });
                continue;
              }
              if (unavailableClusters.delete(observation.cluster)) {
                queue.push({
                  type: "cluster-available",
                  cluster: observation.cluster,
                  timestamp: observation.timestamp,
                  provenance: "inferred",
                });
              }
              for (const scope of observation.unavailableScopes ?? []) {
                queue.push({
                  type: "source-unavailable",
                  cluster: observation.cluster,
                  resource: scope,
                  timestamp: observation.timestamp,
                  provenance: "inferred",
                });
              }
              const resources = observation.value.filter(
                (resource) => !selection || selection.includes(resource.type),
              );
              const current = new Map(
                resources.map((resource) => [resource.id, resource]),
              );
              const previous = baseline.get(observation.cluster);
              if (previous) {
                for (const resource of current.values()) {
                  const before = previous.get(resource.id);
                  if (
                    !before ||
                    before.status !== resource.status ||
                    before.revision !== resource.revision
                  ) {
                    queue.push({
                      type: transitionType(resource, before),
                      cluster: observation.cluster,
                      resource: resource.id,
                      resourceType: resource.type,
                      ...(resource.status === undefined
                        ? {}
                        : { status: resource.status }),
                      timestamp: observation.timestamp,
                      provenance: "inferred",
                    });
                  }
                }
                for (const resource of previous.values()) {
                  if (
                    resource.scope &&
                    (observation.unavailableScopes ?? []).includes(
                      resource.scope,
                    ) &&
                    !current.has(resource.id)
                  ) {
                    current.set(resource.id, resource);
                  }
                }
                for (const resource of previous.values()) {
                  if (!current.has(resource.id)) {
                    queue.push({
                      type: "resource-missing",
                      cluster: observation.cluster,
                      resource: resource.id,
                      resourceType: resource.type,
                      timestamp: observation.timestamp,
                      provenance: "inferred",
                    });
                  }
                }
              }
              // Copy only comparison fields; never retain native payloads or configuration secrets.
              baseline.set(
                observation.cluster,
                new Map(
                  [...current.values()].map((resource) => [
                    resource.id,
                    {
                      id: resource.id,
                      type: resource.type,
                      status: resource.status,
                      raw: {},
                      ...(resource.scope ? { scope: resource.scope } : {}),
                      ...(resource.kind ? { kind: resource.kind } : {}),
                      ...(resource.revision
                        ? { revision: resource.revision }
                        : {}),
                    },
                  ]),
                ),
              );
            }
            initialized = true;
            const retained = [...baseline.values()].reduce(
              (total, resources) => total + resources.size,
              0,
            );
            if (
              queue.length > 10000 ||
              retained > 100000 ||
              baseline.size > 10000 ||
              unavailableClusters.size > 10000
            ) {
              throw new ProxmoxCapacityError();
            }
          }
          const event = queue.shift();
          if (!event) {
            throw new ProxmoxCapacityError();
          }
          return { done: false, value: event };
        } catch (error) {
          if (stopped) {
            return { done: true, value: undefined };
          }
          const cancelled = signal.aborted;
          finish();
          if (cancelled && !(error instanceof ProxmoxCapacityError)) {
            throw new ProxmoxCancellationError();
          }
          throw error;
        } finally {
          pending = false;
        }
      },
      /** Cancels local iteration, including when a for-await loop breaks. */
      async return(): Promise<IteratorResult<InfrastructureEvent>> {
        finish();
        return { done: true, value: undefined };
      },
    };
  }
}

/** Maps truthful observed source transitions without claiming native push or process termination. */
function transitionType(
  resource: EventResource,
  before: EventResource | undefined,
): InfrastructureEvent["type"] {
  if (resource.kind === "configuration") {
    return "configuration-changed";
  }
  if (resource.kind === "storage") {
    return "storage-health-changed";
  }
  if (resource.kind === "ceph") {
    return "ceph-health-changed";
  }
  if (resource.kind === "ha") {
    return "ha-state-changed";
  }
  if (resource.kind === "guest-readiness") {
    return "guest-readiness-observed";
  }
  if (resource.kind === "placement") {
    return "placement-eligibility-changed";
  }
  if (
    resource.kind === "tasks" &&
    resource.status !== "running" &&
    resource.status !== "unknown"
  ) {
    return "task-completed";
  }
  return before ? "status-changed" : "resource-discovered";
}
export type {
  EventDetail,
  EventDetailOptions,
  EventResource,
  EventSnapshot,
} from "./sources.js";
