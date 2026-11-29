import { fleetOptions } from "./validation.js";
import { requireRecord } from "../../core/validation.js";
import { ProxmoxError, throwValidationError } from "../../errors.js";
import type { ProxmoxFleet } from "./index.js";
import { simulatePlacement, evaluatePlacement } from "../placement/index.js";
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
  /** Preferred region contributes scoring only; it never overrides required regions. */ preferredRegion?: string;
  /** Request allowlists intersect registered restrictions. */ allow?: {
    /** Permitted cluster identities. */ clusters?: readonly string[];
    /** Permitted cluster-qualified nodes. */ nodes?: readonly {
      /** Cluster identity. */ cluster: string;
      /** Node identity. */ node: string;
    }[];
  };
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
  async capacity(
    request: FleetPlacementRequest,
    evidence?: import("../placement/types.js").CapacityEvidenceRequest,
  ): Promise<CapacitySnapshot> {
    const {
      region,
      clusterLabels,
      exclude,
      strict,
      allow,
      preferredRegion,
      ...native
    } = snapshotRequest(request);
    fleetOptions({
      ...(region === undefined ? {} : { region }),
      ...(clusterLabels ? { labels: clusterLabels } : {}),
      ...(strict === undefined ? {} : { strict }),
    });
    void preferredRegion;
    validatePlacementRequest(native);
    const registrations = this.fleet
      .list()
      .filter(
        (entry) =>
          entry.metadata.placement?.enabled !== false &&
          !exclude?.clusters?.includes(entry.id) &&
          (!allow?.clusters || allow.clusters.includes(entry.id)),
      );
    const options: FleetOptions = {
      clusters: registrations.map((entry) => entry.id),
      ...(region === undefined ? {} : { region }),
      ...(clusterLabels === undefined ? {} : { labels: clusterLabels }),
      ...(strict === undefined ? {} : { strict }),
      ...(request.signal ? { signal: request.signal } : {}),
    };
    const providers = new Map(
      registrations.map((entry) => [
        entry.id,
        this.fleet.capacityProvider(entry.id),
      ]),
    );
    const observations = await this.fleet.observe(
      (client, readOptions, cluster) => {
        void client;
        const provider = providers.get(cluster);
        if (!provider) {
          throwValidationError("parameters", "format");
        }
        return provider.snapshot(readOptions, {
          ...(request.template === undefined
            ? {}
            : { template: request.template }),
          ...evidence,
          ...(request.storageId === undefined
            ? {}
            : { storageId: request.storageId }),
        });
      },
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
          (allow?.nodes !== undefined &&
            !allow.nodes.some(
              (identity) =>
                identity.cluster === observation.cluster &&
                identity.node === node.node,
            )) ||
          exclude?.nodes?.some(
            (identity) =>
              identity.cluster === observation.cluster &&
              identity.node === node.node,
          );
        // Registry exclusions cannot be overridden by request ranking or policies.
        if (excluded) {
          warnings.push(`node-excluded:${observation.cluster}:${node.node}`);
        }
        nodes.push({
          ...node,
          cluster: observation.cluster,
          ...(registration?.metadata.region === undefined
            ? {}
            : { region: registration.metadata.region }),
          ...(excluded ? { placementExcluded: true } : {}),
        });
      }
      warnings.push(...(observation.value.warnings ?? []));
    }
    return { nodes, warnings };
  }
  /** Greedily simulates a finite heterogeneous batch from one broad qualified capacity snapshot. */
  async simulate(
    requests: readonly (FleetPlacementRequest & {
      /** Unique application identity. */ id: string;
    })[],
    policy: PlacementPolicy = defaultPlacementPolicy,
  ) {
    const entries = requests.map((request) => {
      const { id, ...settings } = request;
      return { id, request: snapshotRequest(settings) };
    });
    const native = entries.map((entry) => ({
      id: entry.id,
      ...nativeRequest(entry.request),
    }));
    simulatePlacement({ nodes: [] }, native, policy);
    const registry = this.fleet.list();
    const snapshot = await this.capacity(
      { cores: 1, memory: 16, storage: "1GiB", includeRejected: true },
      {
        templates: entries.flatMap((entry) =>
          entry.request.template ? [entry.request.template] : [],
        ),
      },
    );
    return simulatePlacement(snapshot, native, policy, (request) => {
      const original = entries.find(
        (entry) => entry.id === request.id,
      )?.request;
      if (!original) {
        throwValidationError("parameters", "format");
      }
      return {
        ...snapshot,
        nodes: snapshot.nodes.map((node) => {
          const metadata = registry.find(
            (entry) => entry.id === node.cluster,
          )?.metadata;
          const labels = Object.entries(original.clusterLabels ?? {}).every(
            ([key, value]) => metadata?.labels?.[key] === value,
          );
          const excluded =
            (original.region !== undefined &&
              metadata?.region !== original.region) ||
            !labels ||
            original.exclude?.clusters?.includes(node.cluster) ||
            (original.allow?.clusters !== undefined &&
              !original.allow.clusters.includes(node.cluster)) ||
            original.exclude?.nodes?.some(
              (identity) =>
                identity.cluster === node.cluster &&
                identity.node === node.node,
            ) ||
            (original.allow?.nodes !== undefined &&
              !original.allow.nodes.some(
                (identity) =>
                  identity.cluster === node.cluster &&
                  identity.node === node.node,
              ));
          return { ...node, ...(excluded ? { placementExcluded: true } : {}) };
        }),
      };
    });
  }
  /** Rechecks an explicitly selected candidate against fresh evidence and current registry restrictions; never reserves capacity. */
  async revalidate(
    candidate: import("../placement/types.js").PlacementCandidate,
    request: FleetPlacementRequest,
    policy: PlacementPolicy = defaultPlacementPolicy,
  ) {
    const copy = snapshotRequest(request);
    if (
      !candidate.eligible ||
      (copy.allow?.clusters &&
        !copy.allow.clusters.includes(candidate.cluster)) ||
      (copy.allow?.nodes &&
        !copy.allow.nodes.some(
          (node) =>
            node.cluster === candidate.cluster && node.node === candidate.node,
        ))
    ) {
      throwValidationError("parameters", "format");
    }
    const candidates = await this.find(
      {
        ...copy,
        includeRejected: true,
        allow: {
          clusters: [candidate.cluster],
          nodes: [{ cluster: candidate.cluster, node: candidate.node }],
        },
      },
      policy,
    );
    const selected = candidates.find(
      (node) =>
        node.cluster === candidate.cluster && node.node === candidate.node,
    );
    if (!selected?.eligible) {
      throw new ProxmoxError(
        "api",
        "Selected placement is no longer eligible.",
        409,
      );
    }
    return selected;
  }
  /** Ranks selected clusters together; hard eligibility remains authoritative. */
  async find(
    request: FleetPlacementRequest,
    policy: PlacementPolicy = defaultPlacementPolicy,
  ) {
    const copy = snapshotRequest(request);
    const snapshot = await this.capacity(copy);
    return evaluatePlacement(snapshot, nativeRequest(copy), policy);
  }
}
/** Extracts native engine requirements without discarding Fleet-specific hard filters. */
function nativeRequest(request: FleetPlacementRequest): PlacementRequest {
  const {
    region,
    clusterLabels,
    exclude,
    strict,
    allow,
    preferredRegion,
    ...native
  } = request;
  void region;
  void clusterLabels;
  void exclude;
  void strict;
  void allow;
  if (preferredRegion) {
    return {
      ...native,
      preferences: {
        ...native.preferences,
        regions: [
          preferredRegion,
          ...(native.preferences?.regions ?? []).filter(
            (region) => region !== preferredRegion,
          ),
        ],
      },
    };
  }
  return native;
}
/** Snapshots caller options and validates qualified selectors before any provider collection. */
function snapshotRequest(
  request: FleetPlacementRequest,
): FleetPlacementRequest {
  requireRecord(request, "parameters");
  fleetOptions({
    ...(request.region === undefined ? {} : { region: request.region }),
    ...(request.clusterLabels ? { labels: request.clusterLabels } : {}),
    ...(request.strict === undefined ? {} : { strict: request.strict }),
  });
  for (const filter of [request.allow, request.exclude]) {
    if (filter === undefined) {
      continue;
    }
    requireRecord(filter, "parameters");
    if (
      Object.keys(filter).some((key) => !["clusters", "nodes"].includes(key))
    ) {
      throwValidationError("parameters", "format");
    }
    if (
      filter.clusters !== undefined &&
      (!Array.isArray(filter.clusters) ||
        filter.clusters.some(
          (cluster) => typeof cluster !== "string" || !cluster,
        ))
    ) {
      throwValidationError("parameters", "format");
    }
    if (
      filter.nodes !== undefined &&
      (!Array.isArray(filter.nodes) ||
        filter.nodes.some(
          (node) =>
            !node ||
            typeof node.cluster !== "string" ||
            typeof node.node !== "string" ||
            !node.cluster ||
            !node.node,
        ))
    ) {
      throwValidationError("parameters", "format");
    }
  }
  if (
    request.preferredRegion !== undefined &&
    (typeof request.preferredRegion !== "string" || !request.preferredRegion)
  ) {
    throwValidationError("parameters", "format");
  }
  validatePlacementRequest(nativeRequest(request));
  const { score, eligibility, signal, ...settings } = request;
  return {
    ...structuredClone(settings),
    ...(score ? { score } : {}),
    ...(eligibility ? { eligibility } : {}),
    ...(signal ? { signal } : {}),
  };
}
