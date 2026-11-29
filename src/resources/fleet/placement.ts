import type { ProxmoxFleet } from "./index.js";
import { PveCapacityProvider, evaluatePlacement } from "../placement/index.js";
import { validatePlacementRequest } from "../placement/engine.js";
import { defaultPlacementPolicy } from "../placement/policy.js";
import type {
  PlacementRequest,
  PlacementPolicy,
  CapacitySnapshot,
} from "../placement/types.js";
import type { FleetOptions } from "./types.js";
/** Fleet selectors supplement existing node eligibility; registry restrictions always win. */
export interface FleetPlacementRequest extends PlacementRequest {
  /** Required exact region. */ region?: string;
  /** Required cluster labels. */ clusterLabels?: Readonly<
    Record<string, string>
  >;
  /** Explicit cluster and cluster-qualified node exclusions. */ exclude?: {
    /** Excluded registration IDs. */ clusters?: readonly string[];
    /** Excluded node identities. */ nodes?: readonly {
      /** Registered cluster identity. */ cluster: string;
      /** Native node identity. */ node: string;
    }[];
  };
  /** Strict observation policy; default partial with diagnostics available through capacity(). */ strict?: boolean;
}
/** Reuses the existing single-cluster eligibility and ranking engine. */
export class FleetPlacement {
  /** Retains an inert registry reference. */
  constructor(private readonly fleet: ProxmoxFleet) {}
  /** Collects qualified capacity with safe partial-cluster observations; no remote reservations. */
  async capacity(request: FleetPlacementRequest): Promise<CapacitySnapshot> {
    const { region, clusterLabels, exclude, strict, ...native } = request;
    validatePlacementRequest(native);
    const registrations = this.fleet
      .list()
      .filter(
        (entry) =>
          entry.metadata.placement?.enabled !== false &&
          !exclude?.clusters?.includes(entry.id),
      );
    const options: FleetOptions = {
      clusters: registrations.map((entry) => entry.id),
      ...(region === undefined ? {} : { region }),
      ...(clusterLabels === undefined ? {} : { labels: clusterLabels }),
      ...(strict === undefined ? {} : { strict }),
      ...(request.signal ? { signal: request.signal } : {}),
    };
    const observations = await this.fleet.observe(
      (client, readOptions) =>
        new PveCapacityProvider(client).snapshot(readOptions, {
          ...(request.template === undefined
            ? {}
            : { template: request.template }),
          ...(request.storageId === undefined
            ? {}
            : { storageId: request.storageId }),
        }),
      options,
    );
    const nodes: CapacitySnapshot["nodes"][number][] = [];
    const warnings: string[] = [];
    for (const observation of observations) {
      if (!observation.available) {
        warnings.push(
          `cluster-unavailable:${observation.cluster}:${observation.code}`,
        );
        continue;
      }
      const registration = registrations.find(
        (entry) => entry.id === observation.cluster,
      );
      for (const node of observation.value.nodes) {
        const policy = registration?.metadata.placement;
        const excluded =
          policy?.excludeNodes?.includes(node.node) ||
          (policy?.allowedNodes !== undefined &&
            !policy.allowedNodes.includes(node.node)) ||
          exclude?.nodes?.some(
            (identity) =>
              identity.cluster === observation.cluster &&
              identity.node === node.node,
          );
        // Registry exclusions cannot be overridden by request ranking or policies.
        if (excluded) {
          warnings.push(`node-excluded:${observation.cluster}:${node.node}`);
          continue;
        }
        nodes.push({ ...node, cluster: observation.cluster });
      }
      warnings.push(...(observation.value.warnings ?? []));
    }
    return { nodes, warnings };
  }
  /** Ranks selected clusters together; hard eligibility remains authoritative. */
  async find(
    request: FleetPlacementRequest,
    policy: PlacementPolicy = defaultPlacementPolicy,
  ) {
    const { region, clusterLabels, exclude, strict, ...native } = request;
    void region;
    void clusterLabels;
    void exclude;
    void strict;
    const snapshot = await this.capacity(request);
    return evaluatePlacement(snapshot, native, policy);
  }
}
