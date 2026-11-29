import type { ReadOptions } from "../../shared/data.js";
import type { RRDPoint, RRDOptions } from "./index.js";
/** Native counter observations in bytes, optionally augmented by watcher-derived rates. */
export interface TrafficMetrics {
  /** Bytes received since guest start; history uses rates instead. */ bytesIn?:
    number | undefined;
  /** Bytes sent since guest start. */ bytesOut?: number | undefined;
  /** Derived bytes/second from two valid samples. */ bytesInPerSecond?:
    number | undefined;
  /** Derived bytes/second from two valid samples. */ bytesOutPerSecond?:
    number | undefined;
}
/** Native block counters and root-disk capacity. */
export interface DiskMetrics {
  /** Cumulative bytes read. */ bytesRead?: number | undefined;
  /** Cumulative bytes written. */ bytesWritten?: number | undefined;
  /** Native root disk capacity in bytes, not total disk capacity. */ capacity?:
    number | undefined;
  /** Derived bytes/second read. */ readBytesPerSecond?: number | undefined;
  /** Derived bytes/second written. */ writeBytesPerSecond?: number | undefined;
}
/** Resource pressure stall averages over the native last ten seconds, in percent. */
export interface PressureMetrics {
  /** CPU some stall percentage. */ cpuSome?: number | undefined;
  /** CPU full stall percentage. */ cpuFull?: number | undefined;
  /** Memory some stall percentage. */ memorySome?: number | undefined;
  /** Memory full stall percentage. */ memoryFull?: number | undefined;
  /** I/O some stall percentage. */ ioSome?: number | undefined;
  /** I/O full stall percentage. */ ioFull?: number | undefined;
}
/** One QEMU status observation; no arbitrary guest commands or hidden agent requests. */
export interface VmMetrics {
  /** Guest identity in this cluster. */ vmid: number;
  /** Source node; resolve a fresh handle after migration. */ node: string;
  /** Local collection wall-clock Unix milliseconds after response consumption. */ timestamp: number;
  /** Native process state. */ status: string;
  /** CPU ratio relative to assigned logical CPUs, not a percentage. */ cpu: {
    /** Native observed utilization ratio. */ usage?: number | undefined;
    /** Native assigned virtual CPU count. */ cores?: number | undefined;
    /** Watcher trapezoidal time-weighted estimate since first compatible sample. */ averageUsage?:
      number | undefined;
  };
  /** Memory fields in bytes; usage denominator is allocated, never clamped. */ memory: {
    /** Native mem observation (balloon-derived or host fallback). */ used?:
      number | undefined;
    /** Native maxmem allocation. */ allocated?: number | undefined;
    /** Balloon total_mem minus free_mem only when both are supplied. */ guestUsed?:
      number | undefined;
    /** Native memhost, including QEMU overhead. */ hostUsed?:
      number | undefined;
    /** Native used divided by allocated; may exceed one. */ usage?:
      number | undefined;
    /** Provenance of used, not a claim that agent configuration guarantees accuracy. */ source:
      "host" | "guest" | "unknown";
  };
  /** Cumulative network counters. */ network: TrafficMetrics;
  /** Cumulative disk counters and native root capacity. */ disk: DiskMetrics;
  /** Native pressure fields when available. */ pressure: PressureMetrics;
  /** Uptime in seconds. */ uptime?: number | undefined;
  /** Per-interface native cumulative traffic; absent means unavailable. */ interfaces?:
    Readonly<Record<string, TrafficMetrics>> | undefined;
  /** Per-device native block counters; absent means unavailable. */ devices?:
    Readonly<Record<string, DiskMetrics>> | undefined;
  /** Original validated object retaining unknown native fields. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Typed normalized historical bucket; native gaps remain explicit. */
export interface VmHistoryPoint {
  /** Native Unix seconds; undefined for an untimed bucket. */ timestamp?:
    number | undefined;
  /** CPU utilization ratio. */ cpuUsage?: number | undefined;
  /** Native memused bytes; balloon/host provenance is not recoverable from RRD. */ memoryUsed?:
    number | undefined;
  /** Native memtotal bytes. */ memoryAllocated?: number | undefined;
  /** Consolidated network receive bytes/second, already a rate. */ networkInPerSecond?:
    number | undefined;
  /** Consolidated network send bytes/second. */ networkOutPerSecond?:
    number | undefined;
  /** Consolidated disk read bytes/second, already a rate. */ diskReadPerSecond?:
    number | undefined;
  /** Consolidated disk write bytes/second, already a rate. */ diskWritePerSecond?:
    number | undefined;
  /** Unmodified native bucket including null gaps. */ raw: RRDPoint;
}
/** Native historical window and consolidation; existing rrd options remain supported. */
export interface VmHistoryOptions extends ReadOptions {
  /** Native window, excluding node-only decade. */ timeframe: Exclude<
    RRDOptions["timeframe"],
    "decade"
  >;
  /** Native consolidation; default AVERAGE. */ cf?: "AVERAGE" | "MAX";
}
/** Explicit demand-driven sampling; no retry or overlapping requests. */
export interface MetricsWatchOptions extends ReadOptions {
  /** Minimum delay between requests in milliseconds; default 2000, range 10–2147483647. */ interval?: number;
}
