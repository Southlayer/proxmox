import type { ProxmoxClient } from "../../core/client.js";
import type { ClusterResource } from "../cluster/types.js";
import type { FleetOptions } from "../fleet/types.js";
import type {
  PlacementRequest,
  PlacementPolicy,
  CapacityProvider,
} from "../placement/types.js";
import { evaluatePlacement, PveCapacityProvider } from "../placement/index.js";
import { mapBounded } from "../../shared/concurrency.js";
import { ProxmoxError } from "../../errors.js";
import type { ReadOptions } from "../../shared/data.js";
/** Explicit additional native observation sources, never a native push-stream claim. */
export type EventDetail =
  | "configuration"
  | "storage"
  | "ceph"
  | "ha"
  | "tasks"
  | "guest-readiness"
  | "placement";
/** Native observations projected to non-sensitive comparison fields. */
export interface EventResource extends ClusterResource {
  /** Native config digest; no config values are retained. */ revision?: string;
  /** Independently failing source scope, used to prevent false missing-resource events. */ scope?: string;
  /** Observation semantics distinct from resource lifecycle. */ kind?: EventDetail;
}
/** One finite native collection with explicit source-level missing evidence. */
export interface EventSnapshot {
  /** Safe source/resource comparison projections. */ resources: EventResource[];
  /** Failed detail source scopes; previous observations remain retained for these scopes. */ unavailableScopes: string[];
}
/** Explicit additional watch costs and application placement requirements. */
export interface EventDetailOptions {
  /** Optional native source families; default aggregate lifecycle only. */ details?: readonly EventDetail[];
  /** Bound per-guest config/readiness reads, default 1000, maximum 10000. */ maxGuestReads?: number;
  /** Explicit placement queries; no scheduling or reservation is performed. */ placements?: readonly {
    /** Application query identity. */ id: string;
    /** Native hard/soft placement requirements. */ request: PlacementRequest;
    /** Explicit policy. */ policy?: PlacementPolicy;
  }[];
}
/** Extracts only Fleet selectors so callback-bearing detail settings never leak to transport or metadata cloning. */
export function eventSelection(options: FleetOptions): FleetOptions {
  return {
    ...(options.clusters === undefined ? {} : { clusters: options.clusters }),
    ...(options.region === undefined ? {} : { region: options.region }),
    ...(options.location === undefined ? {} : { location: options.location }),
    ...(options.labels === undefined ? {} : { labels: options.labels }),
    ...(options.strict === undefined ? {} : { strict: options.strict }),
    ...(options.timeoutMs === undefined
      ? {}
      : { timeoutMs: options.timeoutMs }),
  };
}
/** Collects verified source observations explicitly; failed sources never become empty successful inventories. */
export async function collectEventSnapshot(
  client: ProxmoxClient,
  cluster: string,
  options: EventDetailOptions,
  read: ReadOptions,
  provider: CapacityProvider = new PveCapacityProvider(client, cluster),
): Promise<EventSnapshot> {
  const resources: EventResource[] = (await client.cluster.resources(read)).map(
    (resource) => ({
      id: resource.id,
      type: resource.type,
      status: resource.status,
      node: resource.node,
      vmid: resource.vmid,
      raw: {},
      scope: "aggregate",
    }),
  );
  const native = [...resources];
  const unavailableScopes: string[] = [];
  const details = new Set(options.details ?? []);
  const limit = options.maxGuestReads ?? 1000;
  /** One scope fails independently; state comparison retains its last observation instead of fabricating deletion. */
  const collect = async (
    scope: string,
    operation: () => Promise<void>,
  ): Promise<void> => {
    try {
      await operation();
    } catch (error) {
      if (read.signal?.aborted) {
        throw error;
      }
      unavailableScopes.push(scope);
    }
  };
  const nodes = native
    .filter((resource) => resource.type === "node")
    .flatMap((resource) =>
      resource.node
        ? [resource.node]
        : resource.id.startsWith("node/")
          ? [resource.id.slice(5)]
          : [],
    );
  if (details.has("configuration") || details.has("guest-readiness")) {
    const guests = native.filter(
      (resource) =>
        (resource.type === "qemu" || resource.type === "lxc") &&
        resource.vmid !== undefined &&
        resource.node !== undefined,
    );
    if (guests.length > limit) {
      for (const guest of guests.slice(limit)) {
        if (details.has("configuration")) {
          unavailableScopes.push(`configuration:${guest.id}`);
        }
        if (details.has("guest-readiness") && guest.type === "qemu") {
          unavailableScopes.push(`guest-readiness:${guest.id}`);
        }
      }
    }
    await mapBounded(
      guests.slice(0, limit),
      async (guest) => {
        if (guest.vmid === undefined || !guest.node) {
          return;
        }
        const node = client.nodes.get(guest.node);
        if (details.has("configuration")) {
          const scope = `configuration:${guest.id}`;
          await collect(scope, async () => {
            const config =
              guest.type === "qemu"
                ? (await node.qemu.get(guest.vmid ?? 0).config.desired(read))
                    .raw
                : await node.lxc.get(guest.vmid ?? 0).config.get(read);
            if (typeof config.digest !== "string") {
              throw new ProxmoxError(
                "response",
                "Configuration digest unavailable.",
              );
            }
            resources.push({
              id: scope,
              type: guest.type,
              revision: config.digest,
              scope,
              kind: "configuration",
              raw: {},
            });
          });
        }
        if (details.has("guest-readiness") && guest.type === "qemu") {
          const scope = `guest-readiness:${guest.id}`;
          await collect(scope, async () => {
            await node.qemu.get(guest.vmid ?? 0).agent.ping(read);
            resources.push({
              id: scope,
              type: "qemu",
              status: "ready",
              scope,
              kind: "guest-readiness",
              raw: {},
            });
          });
        }
      },
      4,
      read.signal,
    );
  }
  if (details.has("storage")) {
    await mapBounded(
      nodes,
      async (node) => {
        const scope = `storage:${node}`;
        await collect(scope, async () => {
          for (const storage of await client.nodes
            .get(node)
            .storage.list(read)) {
            let status = "unknown";
            if (storage.enabled === false) {
              status = "disabled";
            } else if (storage.active === true) {
              status = "active";
            } else if (storage.active === false) {
              status = "inactive";
            }
            resources.push({
              id: `storage-health:${node}/${storage.id}`,
              type: "storage",
              status,
              scope,
              kind: "storage",
              raw: {},
            });
          }
        });
      },
      4,
      read.signal,
    );
  }
  if (details.has("ha")) {
    await collect("ha", async () => {
      for (const item of await client.ha.status(read)) {
        if (typeof item.id === "string" && typeof item.state === "string") {
          resources.push({
            id: `ha:${item.id}`,
            type: "ha",
            status: item.state,
            scope: "ha",
            kind: "ha",
            raw: {},
          });
        }
      }
    });
  }
  if (details.has("ceph")) {
    await collect("ceph", async () => {
      const node = nodes[0];
      if (!node) {
        throw new ProxmoxError("response", "No node for Ceph observation.");
      }
      const status = await client.nodes.get(node).ceph.status(read);
      if (status.health === undefined) {
        throw new ProxmoxError("response", "Ceph health unavailable.");
      }
      resources.push({
        id: "ceph-health",
        type: "ceph",
        status: status.health,
        scope: "ceph",
        kind: "ceph",
        raw: {},
      });
    });
  }
  if (details.has("tasks")) {
    await collect("tasks", async () => {
      for (const task of await client.tasks.list(read)) {
        let status = "unknown";
        if (task.status === "RUNNING") {
          status = "running";
        } else if (task.status === "OK") {
          status = "succeeded";
        } else if (task.status === "WARNINGS") {
          status = "succeeded-with-warning";
        } else if (task.status !== undefined) {
          status = "failed";
        }
        resources.push({
          id: task.upid,
          type: "task",
          status,
          scope: "tasks",
          kind: "tasks",
          raw: {},
        });
      }
    });
  }
  if (details.has("placement") && (options.placements?.length ?? 0) > 0) {
    let capacity: import("../placement/types.js").CapacitySnapshot | undefined;
    await collect("placement", async () => {
      capacity = await provider.snapshot(read, {
        templates: (options.placements ?? []).flatMap((query) =>
          query.request.template ? [query.request.template] : [],
        ),
      });
    });
    for (const query of options.placements ?? []) {
      const scope = `placement:${query.id}`;
      if (!capacity) {
        unavailableScopes.push(scope);
        continue;
      }
      const snapshot = capacity;
      await collect(scope, async () => {
        const nodes = snapshot.nodes.map((node) => ({ ...node, cluster }));
        const candidates = evaluatePlacement(
          { ...snapshot, nodes },
          { ...query.request, includeRejected: true },
          query.policy,
        );
        for (const candidate of candidates) {
          resources.push({
            id: `${scope}:${candidate.node}`,
            type: "placement",
            status: candidate.eligible ? "eligible" : "ineligible",
            scope,
            kind: "placement",
            raw: {},
          });
        }
      });
    }
  }
  return { resources, unavailableScopes };
}
