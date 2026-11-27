import {
  responseObject,
  responseArray,
  optionalText,
  optionalNumber,
  textField,
  numberField,
  optionalBoolean,
} from "../../shared/data.js";
import { ProxmoxResponseError } from "../../errors.js";
import type {
  CephStatus,
  CephHealthCheck,
  CephPlacementGroups,
  CephRelease,
  CephMetrics,
} from "./types.js";

/** Validates optional nested maps without inventing empty evidence. */
function optionalMap(
  data: Record<string, unknown>,
  key: string,
): Record<string, unknown> | undefined {
  return data[key] === undefined ? undefined : responseObject(data[key]);
}
/** Retains native health details and summary messages, without logging them. */
function healthChecks(
  value: unknown,
): Readonly<Record<string, CephHealthCheck>> {
  const checks = responseObject(value);
  const result: Record<string, CephHealthCheck> = {};
  for (const [key, value] of Object.entries(checks)) {
    const data = responseObject(value);
    const summary = optionalMap(data, "summary");
    Object.defineProperty(result, key, {
      value: {
        severity: optionalText(data, "severity"),
        message: summary ? optionalText(summary, "message") : undefined,
        raw: { ...data },
      },
      enumerable: true,
    });
  }
  return result;
}
/** Extracts native PG combinations/counts; counts do not establish independent health or usable capacity. */
function placementGroups(data: Record<string, unknown>): CephPlacementGroups {
  return {
    count: optionalNumber(data, "num_pgs"),
    pools: optionalNumber(data, "num_pools"),
    states:
      data.pgs_by_state === undefined
        ? undefined
        : responseArray(data.pgs_by_state, (value) => {
            const state = responseObject(value);
            return {
              state: textField(state, "state_name"),
              count: numberField(state, "count"),
              raw: { ...state },
            };
          }),
    raw: { ...data },
  };
}
/** Extracts only source-verified native rates/counters; absent values remain undefined. */
function metrics(data: Record<string, unknown>): CephMetrics {
  return {
    readOperationsPerSecond: optionalNumber(data, "read_op_per_sec"),
    writeOperationsPerSecond: optionalNumber(data, "write_op_per_sec"),
    readBytesPerSecond: optionalNumber(data, "read_bytes_sec"),
    writeBytesPerSecond: optionalNumber(data, "write_bytes_sec"),
    recoveryBytesPerSecond: optionalNumber(data, "recovering_bytes_per_sec"),
    recoveryObjectsPerSecond: optionalNumber(
      data,
      "recovering_objects_per_sec",
    ),
    degradedObjects: optionalNumber(data, "degraded_objects"),
    misplacedObjects: optionalNumber(data, "misplaced_objects"),
    unfoundObjects: optionalNumber(data, "unfound_objects"),
  };
}
/** Parses the pinned native status and UI-consumed Ceph maps; unknown fields remain in raw.
 * Older nested osdmap is verified by the pinned PVE UI and preserved safely.
 */
export function parseCephStatus(value: unknown, node: string): CephStatus {
  const data = responseObject(value);
  const health = optionalMap(data, "health");
  const pgmap = optionalMap(data, "pgmap");
  const manager = optionalMap(data, "mgrmap");
  const outerOSD = optionalMap(data, "osdmap");
  const osdmap = outerOSD
    ? (optionalMap(outerOSD, "osdmap") ?? outerOSD)
    : undefined;
  let quorum: string[] | undefined;
  if (data.quorum_names !== undefined) {
    if (
      !Array.isArray(data.quorum_names) ||
      data.quorum_names.some((value) => typeof value !== "string")
    ) {
      throw new ProxmoxResponseError();
    }
    quorum = [...data.quorum_names];
  }
  return {
    node,
    fsid: optionalText(data, "fsid"),
    health: health ? optionalText(health, "status") : undefined,
    checks:
      health?.checks === undefined ? undefined : healthChecks(health.checks),
    quorum,
    activeManager: manager ? optionalText(manager, "active_name") : undefined,
    capacity: pgmap
      ? {
          totalBytes: optionalNumber(pgmap, "bytes_total"),
          usedBytes: optionalNumber(pgmap, "bytes_used"),
          availableBytes: optionalNumber(pgmap, "bytes_avail"),
        }
      : undefined,
    osds: osdmap
      ? {
          total: optionalNumber(osdmap, "num_osds"),
          up: optionalNumber(osdmap, "num_up_osds"),
          in: optionalNumber(osdmap, "num_in_osds"),
        }
      : undefined,
    placementGroups: pgmap ? placementGroups(pgmap) : undefined,
    metrics: pgmap ? metrics(pgmap) : undefined,
    raw: { ...data },
  };
}
/** Parses native release metadata; required booleans accept native numeric 0/1 representations. */
export function parseCephRelease(value: unknown): CephRelease {
  const data = responseObject(value);
  const available = optionalBoolean(data, "available");
  const isDefault = optionalBoolean(data, "is-default");
  const unsupported = optionalBoolean(data, "unsupported");
  if (
    available === undefined ||
    isDefault === undefined ||
    unsupported === undefined
  ) {
    throw new ProxmoxResponseError();
  }
  return {
    release: textField(data, "release"),
    version: textField(data, "version"),
    available,
    isDefault,
    unsupported,
    raw: { ...data },
  };
}
