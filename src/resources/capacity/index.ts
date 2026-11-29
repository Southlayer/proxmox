/** Snapshot capacity aggregation without reservations or hidden collection. @module @southlayer/proxmox/capacity */
import { storageCapacityIdentity } from "../placement/storage-identity.js";
import type { CapacitySnapshot } from "../placement/types.js";
/** Explicitly partial capacity totals; undefined means at least one required observation is missing. */
export interface CapacityTotals {
  /** Number of observed nodes, not guaranteed total infrastructure size. */ nodes: number;
  /** Logical CPU count. */ logicalCpus: number | undefined;
  /** Physical cores where known on every observed node. */ physicalCores:
    number | undefined;
  /** Visible allocated virtual CPUs. */ allocatedCpus: number | undefined;
  /** Physical host memory bytes. */ memoryBytes: number | undefined;
  /** Configured visible guest memory bytes. */ allocatedMemoryBytes:
    number | undefined;
  /** Observed host memory bytes, distinct from guest usage. */ hostMemoryUsedBytes:
    number | undefined;
  /** Logical-CPU-weighted observed ratio; no blind percentage averaging. */ cpuUsage:
    number | undefined;
  /** Visible bytes deduplicated by caller-verified global storage identity when supplied, otherwise native cluster/node/storage identity. */ storageBytes:
    number | undefined;
  /** Conservative minimum across shared storage views, never summed repeatedly. */ availableStorageBytes:
    number | undefined;
  /** Oldest component observation in Unix milliseconds. */ oldestTimestamp:
    number | undefined;
  /** Newest component observation in Unix milliseconds. */ newestTimestamp:
    number | undefined;
  /** Native/provider warnings retained; totals are not guaranteed allocatable capacity. */ warnings: readonly string[];
}
/** Aggregates complete fields only; caller must inspect missing values and component timestamps. */
export function summarizeCapacity(snapshot: CapacitySnapshot): CapacityTotals {
  const nodes = snapshot.nodes;
  /** Rejects missing/nonfinite measurements instead of inventing zero observations. */
  const total = (
    values: readonly (number | undefined)[],
  ): number | undefined => {
    if (
      !values.length ||
      values.some(
        (value) => value === undefined || !Number.isFinite(value) || value < 0,
      )
    ) {
      return undefined;
    }
    return values.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  };
  const logicalCpus = total(nodes.map((node) => node.logicalCpus));
  const weighted = total(
    nodes.map((node) =>
      node.cpuUsage === undefined || node.logicalCpus === undefined
        ? undefined
        : node.cpuUsage * node.logicalCpus,
    ),
  );
  const stores = new Map<
    string,
    {
      /** Observed total bytes. */ total: number | undefined;
      /** Available backend bytes. */ available: number | undefined;
    }
  >();
  for (const node of nodes) {
    for (const storage of node.storage) {
      const id = storageCapacityIdentity(node, storage);
      const previous = stores.get(id);
      stores.set(id, {
        total: previous
          ? minimum(previous.total, storage.totalBytes)
          : storage.totalBytes,
        available: previous
          ? minimum(previous.available, storage.availableBytes)
          : storage.availableBytes,
      });
    }
  }
  return {
    nodes: nodes.length,
    logicalCpus,
    physicalCores: total(nodes.map((node) => node.physicalCores)),
    allocatedCpus: total(nodes.map((node) => node.allocatedCpus)),
    memoryBytes: total(nodes.map((node) => node.memoryBytes)),
    allocatedMemoryBytes: total(nodes.map((node) => node.allocatedMemoryBytes)),
    hostMemoryUsedBytes: total(nodes.map((node) => node.hostMemoryUsedBytes)),
    cpuUsage:
      logicalCpus && weighted !== undefined
        ? weighted / logicalCpus
        : undefined,
    storageBytes: total([...stores.values()].map((storage) => storage.total)),
    availableStorageBytes: total(
      [...stores.values()].map((storage) => storage.available),
    ),
    oldestTimestamp: nodes.length
      ? nodes.reduce(
          (oldest, node) => Math.min(oldest, node.timestamp),
          Infinity,
        )
      : undefined,
    newestTimestamp: nodes.length
      ? nodes.reduce(
          (newest, node) => Math.max(newest, node.timestamp),
          -Infinity,
        )
      : undefined,
    warnings: [
      ...(snapshot.warnings ?? []),
      "capacity-is-observed-not-reserved",
      "timestamps-may-differ",
      ...(new Set(nodes.map((node) => node.cluster)).size > 1 &&
      nodes.some((node) =>
        node.storage.some(
          (storage) => storage.shared && storage.sharedIdentity === undefined,
        ),
      )
        ? ["cross-cluster-shared-storage-identity-unverified"]
        : []),
    ],
  };
}
/** Requires both views and conservatively chooses the lower backend capacity. */
function minimum(
  left: number | undefined,
  right: number | undefined,
): number | undefined {
  if (left === undefined || right === undefined) {
    return undefined;
  }
  return Math.min(left, right);
}
