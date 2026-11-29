import type { ReadOptions } from "../../shared/data.js";
import type { StorageSize } from "../qemu/units.js";
/** One node-visible storage observation; shared capacity must never be summed across nodes. */
export interface StorageCapacity {
  /** Cluster storage ID. */ id: string;
  /** Native backend type. */ backend: string;
  /** Native supported content categories; images for QEMU, rootdir for LXC. */ contents?:
    readonly string[] | undefined;
  /** Native shared-storage flag. */ shared?: boolean | undefined;
  /** Caller-verified global allocation namespace for genuinely shared storage across clusters; never inferred from native IDs. */ sharedIdentity?: string;
  /** Explicit thin-provisioning evidence; unknown is not evidence of thick storage. */ thin?:
    boolean | undefined;
  /** Enabled and active evidence. */ available?: boolean | undefined;
  /** Native total bytes. */ totalBytes?: number | undefined;
  /** Native physical/backend available bytes. */ availableBytes?:
    number | undefined;
  /** Configured virtual disk bytes, when separately inventoried. */ allocatedBytes?:
    number | undefined;
}
/** Resource observation independent of PVE transport, ready for future cluster-qualified providers. */
export interface NodeCapacity {
  /** Application-qualified cluster identity. */ cluster: string;
  /** Native node name. */ node: string;
  /** Observation wall-clock Unix milliseconds. */ timestamp: number;
  /** Optional application region supplied by Fleet metadata. */ region?: string;
  /** Explicit registered placement exclusion, independent of administration. */ placementExcluded?: boolean;
  /** Visible non-template guest identifiers for native resource affinity checks. */ guestIds?: readonly number[];
  /** Native availability. */ online?: boolean | undefined;
  /** Explicit native maintenance observation. */ maintenance?:
    boolean | undefined;
  /** Physical cores, distinct from logical processors. */ physicalCores?:
    number | undefined;
  /** Logical CPU count used for vCPU admission. */ logicalCpus?:
    number | undefined;
  /** Sum of visible configured guest vCPUs. */ allocatedCpus?:
    number | undefined;
  /** Observed host CPU ratio, not allocatable capacity. */ cpuUsage?:
    number | undefined;
  /** Physical host bytes. */ memoryBytes?: number | undefined;
  /** Sum of visible configured guest memory bytes. */ allocatedMemoryBytes?:
    number | undefined;
  /** Observed host memory consumption, not guest application usage. */ hostMemoryUsedBytes?:
    number | undefined;
  /** Guest count for spread ranking. */ guests?: number | undefined;
  /** Native or externally verified CPU compatibility labels. */ cpuModels?:
    readonly string[] | undefined;
  /** Application-defined labels, never an authorization mechanism. */ labels?:
    Readonly<Record<string, string>> | undefined;
  /** Verified network/bridge/VNet IDs on this node. */ networks?:
    readonly string[] | undefined;
  /** Verified template volume identifiers available on this node. */ templates?:
    readonly string[] | undefined;
  /** Verified passthrough/resource mapping identifiers. */ hardware?:
    readonly string[] | undefined;
  /** Node-local storage visibility. */ storage: readonly StorageCapacity[];
  /** Safe collection warnings, no raw errors/credentials. */ warnings?:
    readonly string[] | undefined;
}
/** Provider snapshot boundary; supports partial/unreachable nodes without combining their capacities. */
export interface CapacitySnapshot {
  /** Optional existing native guest discovery evidence, reusable by Fleet metrics without another request. */ guestResources?: readonly import("../cluster/types.js").ClusterResource[];
  /** Independent node observations. */ nodes: readonly NodeCapacity[];
  /** Safe collection warnings. */ warnings?: readonly string[];
}
/** Read-only provider; constructing it must perform no I/O. */
export interface CapacityProvider {
  /** Collects bounded observations explicitly, honoring cancellation. */ snapshot(
    options?: ReadOptions,
    evidence?: CapacityEvidenceRequest,
  ): Promise<CapacitySnapshot>;
}
/** Optional collection requirements, separate from planning/scoring callbacks. */
export interface CapacityEvidenceRequest {
  /** Candidate storage ID restriction. */ storageId?: string;
  /** Required local template volume or qemu:VMID/lxc:VMID. */ template?: string;
  /** Batch collection evidence; inventories each relevant backend once. */ templates?: readonly string[];
}
/** Application-owned outstanding allocation, never remotely reserved by this SDK. */
export interface PlacementReservation {
  /** Qualified cluster identity. */ cluster: string;
  /** Candidate node. */ node: string;
  /** Existing provisioned guest identity: skip reservation once observed in this cluster. */ guestId?: number;
  /** Reserved vCPUs. */ cores?: number;
  /** Reserved memory in MiB. */ memory?: number;
  /** Storage ID; shared reservations apply to every candidate seeing this shared backend. */ storageId?: string;
  /** Caller-verified shared allocation namespace; applies storage bytes across clusters, never CPU/RAM. */ sharedStorageIdentity?: string;
  /** Reserved disk bytes. */ storageBytes?: number;
}
/** Explicit admission policy; memory/storage overcommit never enabled by default. */
export interface PlacementPolicy {
  /** Virtual CPUs per logical CPU; default 1. */ cpuOvercommit: number;
  /** Configured memory/physical memory ratio; default 1. */ memoryOvercommit: number;
  /** Host memory reservation in MiB; default 0. */ reserveMemory: number;
  /** Storage reservation in bytes per selected backend; default 0. */ reserveStorage: number;
  /** Required remaining vCPUs after request; default 0. */ minimumCpu: number;
  /** Required remaining memory in MiB; default 0. */ minimumMemory: number;
  /** Required remaining storage bytes; default 0. */ minimumStorage: number;
  /** Permit explicitly known thin backends; still bounded by reported free bytes. */ allowThin: boolean;
  /** Maximum observation age in milliseconds; default 30000. */ maxAgeMs: number;
  /** Policy node allowlist, intersected with request allowlist. */ allowedNodes?: readonly string[];
  /** Policy node denylist, never overridden by a request. */ excludedNodes?: readonly string[];
}
/** Built-in rankings; hard eligibility always takes precedence. */
export type PlacementStrategy =
  "least-utilized" | "bin-packing" | "spread" | "weighted";
/** Read-only placement request; memory is MiB and storage requires explicit units. */
export interface PlacementRequest extends ReadOptions {
  /** Target native guest storage capability; default qemu. */ guestType?:
    "qemu" | "lxc";
  /** Requested virtual CPUs, positive integer. */ cores: number;
  /** Requested memory in MiB, positive integer. */ memory: number;
  /** Requested disk capacity with explicit units. */ storage: StorageSize;
  /** Required native backend type. */ storageBackend?: string;
  /** Required storage ID. */ storageId?: string;
  /** Required network/VNet. */ network?: string;
  /** Required template volume. */ template?: string;
  /** Required CPU compatibility evidence. */ cpuModel?: string;
  /** Required hardware mapping/device labels. */ hardware?: readonly string[];
  /** Required application labels. */ labels?: Readonly<Record<string, string>>;
  /** Request allowlist intersects policy allowlist. */ allowedNodes?: readonly string[];
  /** Request exclusions add to policy exclusions. */ excludedNodes?: readonly string[];
  /** Ranking strategy; default least-utilized. */ strategy?: PlacementStrategy;
  /** Include ineligible candidates with explanations; default false. */ includeRejected?: boolean;
  /** Explicit caller-owned reservation snapshot. */ reservations?: readonly PlacementReservation[];
  /** Nonnegative score weights for weighted ranking. */ weights?: {
    /** CPU contribution. */ cpu?: number;
    /** Memory contribution. */ memory?: number;
    /** Storage contribution. */ storage?: number;
  };
  /** Qualified resources required on the same node; all must match. */ affinity?: readonly {
    /** Cluster identity. */ cluster: string;
    /** Existing guest VMID. */ vmid: number;
  }[];
  /** Qualified resources prohibited on this node. */ antiAffinity?: readonly {
    /** Cluster identity. */ cluster: string;
    /** Existing guest VMID. */ vmid: number;
  }[];
  /** Explicit application hard constraint, evaluated on a defensive observation. */ eligibility?: (
    node: NodeCapacity,
  ) => boolean;
  /** Soft preferences never relax hard constraints. */ preferences?: {
    /** Preferred application regions, ranked in caller order. */ regions?: readonly string[];
    /** Preferred cluster identities. */ clusters?: readonly string[];
    /** Preferred native storage IDs. */ storage?: readonly string[];
    /** Nonnegative preference weight; default 1. */ weight?: number;
  };
  /** Application scorer over a defensive candidate snapshot; cannot override eligibility. */ score?: (
    candidate: PlacementCandidate,
  ) => number;
}
/** Stable rejection categories, independent of native remote error text. */
export type PlacementRejection =
  | "resource-affinity"
  | "resource-anti-affinity"
  | "application-constraint"
  | "node-unavailable"
  | "node-excluded"
  | "maintenance"
  | "insufficient-cpu"
  | "insufficient-memory"
  | "insufficient-storage"
  | "storage-unavailable"
  | "network-unavailable"
  | "template-unavailable"
  | "incompatible-hardware"
  | "missing-evidence"
  | "stale-observation";
/** Explainable candidate; all capacity is a staleable observation, not a reservation. */
export interface PlacementCandidate {
  /** Qualified cluster identity. */ cluster: string;
  /** Native node. */ node: string;
  /** Observation Unix milliseconds. */ timestamp: number;
  /** Hard eligibility result. */ eligible: boolean;
  /** Structured hard-constraint failures. */ rejections: PlacementRejection[];
  /** Missing evidence identifiers. */ missing: string[];
  /** Safe collection/ranking warnings. */ warnings: string[];
  /** Compatible selected storage, when available. */ storage?:
    StorageCapacity | undefined;
  /** Defensive original observation. */ observed: NodeCapacity;
  /** Remaining capacity before the requested allocation. */ effective: {
    /** vCPUs. */ cpu: number;
    /** Bytes. */ memoryBytes: number;
    /** Bytes. */ storageBytes: number;
  };
  /** Requested capacity, normalized to bytes. */ requested: {
    /** vCPUs. */ cpu: number;
    /** Bytes. */ memoryBytes: number;
    /** Bytes. */ storageBytes: number;
  };
  /** Effective caller reservations after observed-guest deduplication. */ appliedReservations?: readonly PlacementReservation[];
  /** Defensive effective admission policy. */ policy?: PlacementPolicy;
  /** Observation age milliseconds; undefined for invalid timestamps. */ observationAgeMs?: number;
  /** Soft ranking score; greater ranks first. */ score: number;
  /** Individual score contributions. */ contributions: Readonly<
    Record<string, number>
  >;
}
