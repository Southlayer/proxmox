/** Explicit multi-cluster registry and bounded observation. @module @southlayer/proxmox/fleet */
import { randomUUID } from "node:crypto";

import { FleetMetrics } from "./metrics.js";
import { FleetInventory } from "./inventory.js";
import { fleetOptions } from "./validation.js";
import { mapBounded } from "../../shared/concurrency.js";
import { collectEventSnapshot, eventSelection } from "../events/sources.js";
import { InfrastructureEvents } from "../events/index.js";
import {
  discoverTopology,
  InfrastructureTopology,
  topologyIdentity,
} from "../topology/index.js";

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
  /** Safe automatic serialization without credentials, transport state or registered client objects. */
  toJSON() {
    return {
      type: "ProxmoxFleet",
      id: this.id,
      closed: this.closed,
      clusters: this.entries.size,
    };
  }
  /** Safe automatic Node.js inspection; never traverses retained authentication state. */
  [Symbol.for("nodejs.util.inspect.custom")]() {
    return this.toJSON();
  }

  /** Additional native inventories; construction starts no I/O. */
  get inventory(): FleetInventory {
    this.assertOpen();
    return new FleetInventory(this);
  }
  /** Constructs an explicit polling source; creating it never starts observation. */
  get events(): InfrastructureEvents {
    this.assertOpen();
    return new InfrastructureEvents(async (signal, settings) => {
      const registry = this.list();
      const observations = await this.observe(
        async (client, read, cluster) => {
          const metadata = registry.find(
            (entry) => entry.id === cluster,
          )?.metadata;
          const source = this.capacityProvider(cluster);
          const provider: import("../placement/types.js").CapacityProvider = {
            snapshot: async (options, evidence) => {
              const snapshot = await source.snapshot(options, evidence);
              return {
                ...snapshot,
                nodes: snapshot.nodes.map((node) => ({
                  ...node,
                  cluster,
                  ...(metadata?.region ? { region: metadata.region } : {}),
                  placementExcluded:
                    node.placementExcluded === true ||
                    metadata?.placement?.enabled === false ||
                    metadata?.placement?.excludeNodes?.includes(node.node) ===
                      true ||
                    (metadata?.placement?.allowedNodes !== undefined &&
                      !metadata.placement.allowedNodes.includes(node.node)),
                })),
              };
            },
          };
          return collectEventSnapshot(
            client,
            cluster,
            settings,
            read,
            provider,
          );
        },
        { ...eventSelection(settings), signal },
      );
      return observations.map((observation) =>
        observation.available
          ? {
              ...observation,
              value: observation.value.resources,
              unavailableScopes: observation.value.unavailableScopes,
            }
          : observation,
      );
    }, this.shutdown.signal);
  }
  /** Explicit aggregate topology collection; unavailable clusters remain partial-graph warnings. */
  get topology() {
    return {
      /** Collects only native observed aggregate placement relationships. */
      get: async (
        options: FleetOptions &
          import("../topology/discovery.js").TopologyDiscoveryOptions = {},
      ) => {
        const registry = this.list();
        const results = await this.observe(
          (client, readOptions, cluster) =>
            discoverTopology(client, cluster, { ...options, ...readOptions }),
          options,
        );
        const graphs = results.flatMap((result) =>
          result.available ? [result.value.toJSON()] : [],
        );
        const nodes = graphs.flatMap((graph) => graph.nodes);
        const edges = graphs.flatMap((graph) => graph.edges);
        const ids = new Set(nodes.map((node) => node.id));
        const timestamp = Date.now();
        const fleet = topologyIdentity("", "fleet", this.id);
        nodes.push({
          id: fleet,
          type: "fleet",
          cluster: "",
          resource: this.id,
          timestamp,
        });
        ids.add(fleet);
        for (const result of results) {
          const metadata = registry.find(
            (entry) => entry.id === result.cluster,
          )?.metadata;
          const root = topologyIdentity(
            result.cluster,
            "cluster",
            result.cluster,
          );
          if (!ids.has(root)) {
            ids.add(root);
            nodes.push({
              id: root,
              type: "cluster",
              cluster: result.cluster,
              resource: result.cluster,
              timestamp: result.timestamp,
              data: { available: result.available, source: "registration" },
            });
          }
          let parent = fleet;
          if (metadata?.region !== undefined) {
            parent = topologyIdentity("", "region", metadata.region);
            if (!ids.has(parent)) {
              ids.add(parent);
              nodes.push({
                id: parent,
                type: "region",
                cluster: "",
                resource: metadata.region,
                timestamp,
                data: { source: "registration" },
              });
              edges.push({
                from: parent,
                to: fleet,
                type: "registered-in-fleet",
                provenance: "observed",
                timestamp,
              });
            }
          }
          edges.push({
            from: root,
            to: parent,
            type: "registered-membership",
            provenance: "observed",
            timestamp,
          });
        }
        return new InfrastructureTopology(nodes, edges, [
          ...graphs.flatMap((graph) => graph.warnings),
          ...results.flatMap((result) =>
            result.available
              ? []
              : [`cluster-unavailable:${result.cluster}:${result.code}`],
          ),
        ]);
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
  get metrics(): FleetMetrics {
    this.assertOpen();
    return new FleetMetrics(this);
  }
  /** Collects all selected administrative nodes, including nodes excluded from placement. */
  async capacity(options: FleetOptions = {}) {
    const registry = this.list();
    const providers = new Map(
      registry.map((entry) => [entry.id, this.capacityProvider(entry.id)]),
    );
    const clusters = await this.observe(
      async (client, readOptions, cluster) => {
        const provider = providers.get(cluster);
        if (!provider) {
          throwValidationError("parameters", "format");
        }
        const snapshot = await provider.snapshot(readOptions);
        // Generic providers need not contain native guest records; retrieve those only when required by metrics.
        return snapshot;
      },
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
    const regions = [
      ...new Set(
        registry.flatMap((entry) =>
          entry.metadata.region === undefined ? [] : [entry.metadata.region],
        ),
      ),
    ]
      .sort()
      .map((region) => {
        const identities = new Set(
          registry
            .filter((entry) => entry.metadata.region === region)
            .map((entry) => entry.id),
        );
        const components = nodes.filter((node) => identities.has(node.cluster));
        return {
          region,
          totals: summarizeCapacity({ nodes: components, warnings }),
          clusters: clusters.filter((cluster) =>
            identities.has(cluster.cluster),
          ),
        };
      });
    return { clusters, snapshot, totals: summarizeCapacity(snapshot), regions };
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
      /** Caller-owned explicit capacity evidence provider. */ provider?: import("../placement/types.js").CapacityProvider;
    }
  >();
  private readonly shutdown = new AbortController();
  private closed = false;
  private closing: Promise<void> | undefined;
  /** Validates bounded cluster concurrency; performs no network operations. */
  constructor(
    private readonly concurrency = 4,
    /** Stable application Fleet identity; default random per registry. */ readonly id: string = randomUUID(),
  ) {
    if (typeof id !== "string" || !id) {
      throwValidationError("parameters", "format");
    }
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
      typeof id !== "string" ||
      !client ||
      typeof client.close !== "function" ||
      !/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$/.test(id) ||
      this.entries.has(id) ||
      [...this.entries.values()].some((entry) => entry.client === client)
    ) {
      throwValidationError("parameters", "format");
    }
    this.entries.set(id, { client, metadata: copyMetadata(metadata) });
  }
  /** Installs a caller-owned capacity evidence provider; no snapshot or remote mutation is performed. */
  setCapacityProvider(
    id: string,
    provider: import("../placement/types.js").CapacityProvider,
  ): void {
    if (!provider || typeof provider.snapshot !== "function") {
      throwValidationError("parameters", "type");
    }
    this.entry(id).provider = provider;
  }
  /** Resolves the registered evidence provider or an inert native default. No collection is performed. */
  capacityProvider(
    id: string,
  ): import("../placement/types.js").CapacityProvider {
    const entry = this.entry(id);
    return entry.provider ?? new PveCapacityProvider(entry.client, id);
  }
  /** Updates metadata defensively; ownership transfer is not an implicit metadata operation. */
  configure(id: string, metadata: Omit<FleetRegistration, "owned">): void {
    const entry = this.entry(id);
    if (!metadata || typeof metadata !== "object" || "owned" in metadata) {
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
      cluster: string,
    ) => Promise<T>,
    options: FleetOptions = {},
  ): Promise<FleetObservation<T>[]> {
    this.assertOpen();
    options = fleetOptions(options);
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
              read(client, { signal }, cluster),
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
  close(): Promise<void> {
    this.closing ??= this.closeOwned();
    return this.closing;
  }
  /** Closes every owned client with bounded concurrency, even when one close fails. */
  private async closeOwned(): Promise<void> {
    if (this.closed) {
      return;
    }
    this.closed = true;
    this.shutdown.abort();
    const owned = [...this.entries.values()].filter(
      (entry) => entry.metadata.owned,
    );
    this.entries.clear();
    const failures = await mapBounded(
      owned,
      async (entry) => {
        try {
          await entry.client.close();
          return false;
        } catch {
          return true;
        }
      },
      this.concurrency,
    );
    if (failures.some(Boolean)) {
      throw new ProxmoxError(
        "connection",
        "An owned Fleet client failed to close.",
      );
    }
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

export { FleetInventory } from "./inventory.js";
export type { NodeInventory } from "./inventory.js";

export { FleetMetrics, aggregateFleetHistory } from "./metrics.js";
export type { FleetHistorySeries, FleetHistoryPoint } from "./metrics.js";
