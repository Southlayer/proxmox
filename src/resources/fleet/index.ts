/** Explicit multi-cluster registry and bounded observation. @module @southlayer/proxmox/fleet */
import { InfrastructureEvents } from "../events/index.js";
import { resourceTopology, InfrastructureTopology } from "../topology/index.js";

import { waitForOperation } from "../../core/cancellation.js";
import { ProxmoxTimeoutError } from "../../errors.js";
import { summarizeCapacity } from "../capacity/index.js";
import { PveCapacityProvider } from "../placement/index.js";

import { FleetDiscovery } from "./discovery.js";
import { FleetPlacement } from "./placement.js";

import type { ProxmoxClient } from "../../core/client.js";
import {
  ProxmoxCancellationError,
  ProxmoxClosedError,
  ProxmoxError,
  throwValidationError,
} from "../../errors.js";
import type {
  FleetRegistration,
  FleetOptions,
  FleetObservation,
} from "./types.js";
export type {
  FleetRegistration,
  FleetOptions,
  FleetObservation,
} from "./types.js";
/** Inert application registry; supplied clients remain caller-owned unless explicitly transferred. */
export class ProxmoxFleet {
  /** Constructs an explicit polling source; creating it never starts observation. */
  get events(): InfrastructureEvents {
    this.assertOpen();
    return new InfrastructureEvents(
      (signal, settings) =>
        this.observe((client, options) => client.cluster.resources(options), {
          ...settings,
          signal,
        }),
      this.shutdown.signal,
    );
  }
  /** Explicit aggregate topology collection; unavailable clusters remain partial-graph warnings. */
  get topology() {
    return {
      /** Collects only native observed aggregate placement relationships. */
      get: async (options: FleetOptions = {}) => {
        const results = await this.observe(
          (client, readOptions) => client.cluster.resources(readOptions),
          options,
        );
        const graphs = results.flatMap((result) =>
          result.available
            ? [
                resourceTopology(
                  result.cluster,
                  result.value,
                  result.timestamp,
                ).toJSON(),
              ]
            : [],
        );
        return new InfrastructureTopology(
          graphs.flatMap((graph) => graph.nodes),
          graphs.flatMap((graph) => graph.edges),
          results.flatMap((result) =>
            result.available
              ? []
              : [`cluster-unavailable:${result.cluster}:${result.code}`],
          ),
        );
      },
    };
  }
  /** Registry namespace; get(id) returns the existing caller client. */
  get clusters(): ProxmoxFleet {
    this.assertOpen();
    return this;
  }
  /** ACL-filtered qualified QEMU discovery. */
  get qemu() {
    this.assertOpen();
    return {
      /** Lists cluster-qualified native QEMU observations. */
      list: (options: FleetOptions = {}) =>
        new FleetDiscovery(this, "qemu").list(options),
      /** Resolves only the explicitly selected cluster, preserving VM handle types. */
      find: (
        identity: {
          /** Cluster identity. */ cluster: string;
          /** VMID. */ vmid: number;
        },
        options: import("../../shared/data.js").ReadOptions = {},
      ) => this.get(identity.cluster).qemu.find(identity.vmid, options),
    };
  }
  /** ACL-filtered qualified container discovery. */
  get lxc() {
    this.assertOpen();
    return {
      /** Lists cluster-qualified native container observations. */
      list: (options: FleetOptions = {}) =>
        new FleetDiscovery(this, "lxc").list(options),
      /** Resolves only the explicitly selected cluster, preserving container handle types. */
      find: (
        identity: {
          /** Cluster identity. */ cluster: string;
          /** VMID. */ vmid: number;
        },
        options: import("../../shared/data.js").ReadOptions = {},
      ) => this.get(identity.cluster).lxc.find(identity.vmid, options),
    };
  }
  /** Native aggregate node discovery. */
  get nodes(): FleetDiscovery {
    this.assertOpen();
    return new FleetDiscovery(this, "node");
  }
  /** Native aggregate storage discovery; shared entries remain qualified rather than blindly summed. */
  get storage(): FleetDiscovery {
    this.assertOpen();
    return new FleetDiscovery(this, "storage");
  }
  /** Explicit capacity-derived metrics; source timestamps and missing observations remain visible. */
  get metrics() {
    return {
      /** Collects weighted host/allocated capacity observations, not guest-memory estimates. */
      current: (options: FleetOptions = {}) => this.capacity(options),
    };
  }
  /** Collects all selected administrative nodes, including nodes excluded from placement. */
  async capacity(options: FleetOptions = {}) {
    const clusters = await this.observe(
      (client, readOptions) =>
        new PveCapacityProvider(client).snapshot(readOptions),
      options,
    );
    const nodes = clusters.flatMap((observation) =>
      observation.available
        ? observation.value.nodes.map((node) => ({
            ...node,
            cluster: observation.cluster,
          }))
        : [],
    );
    const warnings = clusters.flatMap((observation) =>
      observation.available
        ? [...(observation.value.warnings ?? [])]
        : [`cluster-unavailable:${observation.cluster}:${observation.code}`],
    );
    const snapshot = { nodes, warnings };
    return { clusters, snapshot, totals: summarizeCapacity(snapshot) };
  }
  /** Cross-cluster planner, created lazily without observations. */
  get placement(): FleetPlacement {
    this.assertOpen();
    return new FleetPlacement(this);
  }
  private readonly entries = new Map<
    string,
    {
      /** Registered client, never serialized. */ client: ProxmoxClient;
      /** Defensive registration metadata. */ metadata: FleetRegistration;
    }
  >();
  private readonly shutdown = new AbortController();
  private closed = false;
  /** Validates bounded cluster concurrency; performs no network operations. */
  constructor(private readonly concurrency = 4) {
    if (
      !Number.isSafeInteger(concurrency) ||
      concurrency < 1 ||
      concurrency > 64
    ) {
      throwValidationError("concurrency", "range");
    }
  }
  /** Registers one stable identity without contacting or authenticating the cluster. */
  register(
    id: string,
    client: ProxmoxClient,
    metadata: FleetRegistration = {},
  ): void {
    this.assertOpen();
    if (
      !/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$/.test(id) ||
      this.entries.has(id) ||
      [...this.entries.values()].some((entry) => entry.client === client)
    ) {
      throwValidationError("parameters", "format");
    }
    this.entries.set(id, { client, metadata: copyMetadata(metadata) });
  }
  /** Updates metadata defensively; ownership transfer is not an implicit metadata operation. */
  configure(id: string, metadata: Omit<FleetRegistration, "owned">): void {
    const entry = this.entry(id);
    if ("owned" in metadata) {
      throwValidationError("parameters", "format");
    }
    entry.metadata = {
      ...copyMetadata(metadata),
      ...(entry.metadata.owned === undefined
        ? {}
        : { owned: entry.metadata.owned }),
    };
  }
  /** Returns the caller's original cluster client for ordinary administrative operations. */
  get(id: string): ProxmoxClient {
    return this.entry(id).client;
  }
  /** Returns defensive metadata snapshots without exposing client credentials. */
  list(): {
    /** Cluster identity. */ id: string;
    /** Defensive metadata. */ metadata: FleetRegistration;
  }[] {
    this.assertOpen();
    return [...this.entries].map(([id, entry]) => ({
      id,
      metadata: structuredClone(entry.metadata),
    }));
  }
  /** Removes a registration, returning its client and transferring any owned lifecycle back to caller. Existing reads retain their snapshot. */
  remove(id: string): ProxmoxClient {
    const entry = this.entry(id);
    this.entries.delete(id);
    return entry.client;
  }
  /** Executes one explicit read callback per selected cluster with bounded concurrency and safe partial failures. No writes are retried. */
  async observe<T>(
    read: (
      client: ProxmoxClient,
      options: {
        /** Composed cancellation and deadline. */ signal: AbortSignal;
      },
    ) => Promise<T>,
    options: FleetOptions = {},
  ): Promise<FleetObservation<T>[]> {
    this.assertOpen();
    if (
      options.timeoutMs !== undefined &&
      (!Number.isSafeInteger(options.timeoutMs) ||
        options.timeoutMs < 1 ||
        options.timeoutMs > 2147483647)
    ) {
      throwValidationError("timeoutMs", "range");
    }
    const deadline = new AbortController();
    const timer =
      options.timeoutMs === undefined
        ? undefined
        : setTimeout(() => deadline.abort(), options.timeoutMs);
    const signals = [this.shutdown.signal, deadline.signal];
    if (options.signal) {
      signals.push(options.signal);
    }
    const signal = AbortSignal.any(signals);
    const entries = [...this.entries].filter(
      ([id, { metadata }]) =>
        (!options.clusters || options.clusters.includes(id)) &&
        (options.region === undefined || metadata.region === options.region) &&
        (options.location === undefined ||
          metadata.location === options.location) &&
        Object.entries(options.labels ?? {}).every(
          ([key, value]) => metadata.labels?.[key] === value,
        ),
    );
    const results: FleetObservation<T>[] = new Array(entries.length);
    let next = 0;
    /** Drains the finite snapshot without scheduling a background worker. */
    const worker = async (): Promise<void> => {
      while (next < entries.length) {
        if (signal.aborted) {
          throw new ProxmoxCancellationError();
        }
        const index = next++;
        const entry = entries[index];
        if (!entry) {
          return;
        }
        const [cluster, { client }] = entry;
        try {
          results[index] = {
            cluster,
            timestamp: Date.now(),
            available: true,
            value: await waitForOperation(
              read(client, { signal }),
              signal,
              this.shutdown.signal,
            ),
          };
        } catch (error) {
          if (this.shutdown.signal.aborted) {
            throw new ProxmoxClosedError();
          }
          if (deadline.signal.aborted) {
            throw new ProxmoxTimeoutError();
          }
          if (signal.aborted) {
            throw new ProxmoxCancellationError();
          }
          results[index] = {
            cluster,
            timestamp: Date.now(),
            available: false,
            code:
              error instanceof ProxmoxError ? error.code : "observation-failed",
          };
        }
      }
    };
    try {
      if (signal.aborted) {
        throw new ProxmoxCancellationError();
      }
      await Promise.all(
        Array.from(
          { length: Math.min(this.concurrency, entries.length) },
          worker,
        ),
      );
      if (options.strict && results.some((result) => !result.available)) {
        throw new ProxmoxError("response", "Fleet observation incomplete.");
      }
      return results;
    } finally {
      if (timer !== undefined) {
        clearTimeout(timer);
      }
    }
  }
  /** Observes cluster membership/quorum independently; an unreachable cluster is reported explicitly. */
  status(options: FleetOptions = {}) {
    return this.observe(
      (client, readOptions) => client.cluster.status(readOptions),
      options,
    );
  }
  /** Aborts local fleet reads and closes only explicitly owned clients. */
  async close(): Promise<void> {
    if (this.closed) {
      return;
    }
    this.closed = true;
    this.shutdown.abort();
    const owned = [...this.entries.values()].filter(
      (entry) => entry.metadata.owned,
    );
    this.entries.clear();
    await Promise.all(owned.map((entry) => entry.client.close()));
  }
  /** Rejects use after fleet shutdown. */
  private assertOpen(): void {
    if (this.closed) {
      throw new ProxmoxClosedError();
    }
  }
  /** Resolves an explicit cluster ID; never searches ambiguous VMIDs. */
  private entry(id: string) {
    this.assertOpen();
    const entry = this.entries.get(id);
    if (!entry) {
      throwValidationError("parameters", "format");
    }
    return entry;
  }
}
/** Validates registry metadata and returns a defensive snapshot. */
function copyMetadata(metadata: FleetRegistration): FleetRegistration {
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
    throwValidationError("parameters", "format");
  }
  for (const key of Object.keys(metadata)) {
    if (!["region", "location", "labels", "owned", "placement"].includes(key)) {
      throwValidationError("parameters", "format");
    }
  }
  for (const value of [metadata.region, metadata.location]) {
    if (
      value !== undefined &&
      (typeof value !== "string" || !value.length || value.length > 256)
    ) {
      throwValidationError("parameters", "format");
    }
  }
  if (metadata.owned !== undefined && typeof metadata.owned !== "boolean") {
    throwValidationError("parameters", "format");
  }
  if (
    metadata.labels !== undefined &&
    (typeof metadata.labels !== "object" ||
      metadata.labels === null ||
      Array.isArray(metadata.labels) ||
      Object.values(metadata.labels).some((value) => typeof value !== "string"))
  ) {
    throwValidationError("parameters", "format");
  }
  if (metadata.placement !== undefined) {
    const placement = metadata.placement;
    if (
      !placement ||
      typeof placement !== "object" ||
      Array.isArray(placement) ||
      Object.keys(placement).some(
        (key) => !["enabled", "allowedNodes", "excludeNodes"].includes(key),
      ) ||
      (placement.enabled !== undefined &&
        typeof placement.enabled !== "boolean")
    ) {
      throwValidationError("parameters", "format");
    }
    for (const nodes of [placement.allowedNodes, placement.excludeNodes]) {
      if (
        nodes !== undefined &&
        (!Array.isArray(nodes) ||
          nodes.some((node) => typeof node !== "string" || !node.length))
      ) {
        throwValidationError("parameters", "format");
      }
    }
  }
  return structuredClone(metadata);
}

export { FleetPlacement } from "./placement.js";
export type { FleetPlacementRequest } from "./placement.js";

export { FleetDiscovery } from "./discovery.js";
export type { FleetResourceType } from "./discovery.js";
