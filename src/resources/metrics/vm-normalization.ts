import {
  optionalNumber,
  responseObject,
  textField,
} from "../../shared/data.js";
import { ProxmoxResponseError } from "../../errors.js";
import type {
  VmMetrics,
  TrafficMetrics,
  DiskMetrics,
  VmHistoryPoint,
} from "./vm-types.js";
import type { RRDPoint } from "./index.js";

/** Reads a nonnegative native observation; absence is never replaced by zero. */
function measurement(
  data: Record<string, unknown>,
  key: string,
): number | undefined {
  const value = optionalNumber(data, key);
  if (value !== undefined && value < 0) {
    throw new ProxmoxResponseError();
  }
  return value;
}
/** Validates per-interface counters without guessing from aggregate fields. */
function interfaces(
  value: unknown,
): Record<string, TrafficMetrics> | undefined {
  if (value === undefined) {
    return undefined;
  }
  const result: Record<string, TrafficMetrics> = {};
  for (const [key, entry] of Object.entries(responseObject(value))) {
    const data = responseObject(entry);
    Object.defineProperty(result, key, {
      enumerable: true,
      value: {
        bytesIn: measurement(data, "netin"),
        bytesOut: measurement(data, "netout"),
      },
    });
  }
  return result;
}
/** Validates per-device QMP byte counters; other block statistics remain in raw. */
function devices(value: unknown): Record<string, DiskMetrics> | undefined {
  if (value === undefined) {
    return undefined;
  }
  const result: Record<string, DiskMetrics> = {};
  for (const [key, entry] of Object.entries(responseObject(value))) {
    const data = responseObject(entry);
    Object.defineProperty(result, key, {
      enumerable: true,
      value: {
        bytesRead: measurement(data, "rd_bytes"),
        bytesWritten: measurement(data, "wr_bytes"),
      },
    });
  }
  return result;
}
/** Converts a full native QEMU status response with explicit balloon/host provenance. */
export function normalizeVmMetrics(
  value: unknown,
  node: string,
  vmid: number,
  timestamp: number,
): VmMetrics {
  const data = responseObject(value);
  const balloon =
    data.ballooninfo === undefined
      ? undefined
      : responseObject(data.ballooninfo);
  const total = balloon ? measurement(balloon, "total_mem") : undefined;
  const free = balloon ? measurement(balloon, "free_mem") : undefined;
  const guestUsed =
    total !== undefined && free !== undefined && total >= free
      ? total - free
      : undefined;
  const used = measurement(data, "mem");
  const hostUsed = measurement(data, "memhost");
  const allocated = measurement(data, "maxmem");
  let source: VmMetrics["memory"]["source"] = "unknown";
  if (guestUsed !== undefined) {
    source = "guest";
  } else if (hostUsed !== undefined && used === hostUsed) {
    source = "host";
  }
  return {
    vmid,
    node,
    timestamp,
    status: textField(data, "status"),
    cpu: { usage: measurement(data, "cpu"), cores: measurement(data, "cpus") },
    memory: {
      used,
      allocated,
      guestUsed,
      hostUsed,
      usage:
        used !== undefined && allocated !== undefined && allocated > 0
          ? used / allocated
          : undefined,
      source,
    },
    network: {
      bytesIn: measurement(data, "netin"),
      bytesOut: measurement(data, "netout"),
    },
    disk: {
      bytesRead: measurement(data, "diskread"),
      bytesWritten: measurement(data, "diskwrite"),
      capacity: measurement(data, "maxdisk"),
    },
    pressure: {
      cpuSome: measurement(data, "pressurecpusome"),
      cpuFull: measurement(data, "pressurecpufull"),
      memorySome: measurement(data, "pressurememorysome"),
      memoryFull: measurement(data, "pressurememoryfull"),
      ioSome: measurement(data, "pressureiosome"),
      ioFull: measurement(data, "pressureiofull"),
    },
    uptime: measurement(data, "uptime"),
    interfaces: interfaces(data.nics),
    devices: devices(data.blockstat),
    raw: structuredClone(data),
  };
}
/** Converts one already-consolidated native RRD bucket without deriving counter deltas. */
export function normalizeVmHistory(raw: RRDPoint): VmHistoryPoint {
  return {
    timestamp: raw.time ?? undefined,
    cpuUsage: raw.cpu ?? undefined,
    memoryUsed: raw.memused ?? undefined,
    memoryAllocated: raw.memtotal ?? undefined,
    networkInPerSecond: raw.netin ?? undefined,
    networkOutPerSecond: raw.netout ?? undefined,
    diskReadPerSecond: raw.diskread ?? undefined,
    diskWritePerSecond: raw.diskwrite ?? undefined,
    raw,
  };
}
