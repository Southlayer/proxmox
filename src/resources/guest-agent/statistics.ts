import { ProxmoxResponseError } from "../../errors.js";
import {
  responseObject,
  numberField,
  optionalNumber,
  textField,
} from "../../shared/data.js";
import type { GuestRecord } from "./types.js";

/** Native cumulative CPU counters in milliseconds; no utilization percentages are derived. */
export interface GuestCPUStatistics extends GuestRecord {
  /** Native OS discriminator; future types remain available through raw. */
  type: string;
  /** Linux guest CPU index, if this is a Linux statistics record. */
  cpu?: number | undefined;
  /** Cumulative user milliseconds. */
  userMs?: number | undefined;
  /** Cumulative nice-user milliseconds. */
  niceMs?: number | undefined;
  /** Cumulative kernel milliseconds. */
  systemMs?: number | undefined;
  /** Cumulative idle milliseconds. */
  idleMs?: number | undefined;
  /** Cumulative I/O wait milliseconds, when available. */
  ioWaitMs?: number | undefined;
  /** Cumulative interrupt milliseconds. */
  irqMs?: number | undefined;
  /** Cumulative software-interrupt milliseconds. */
  softIrqMs?: number | undefined;
  /** Cumulative stolen milliseconds. */
  stealMs?: number | undefined;
  /** Cumulative nested guest milliseconds. */
  guestMs?: number | undefined;
  /** Cumulative nice nested guest milliseconds. */
  guestNiceMs?: number | undefined;
}
/** Native block-device counters: sectors, operations, milliseconds and current in-flight I/O. */
export interface GuestDiskCounters {
  /** Sectors read; no unverified sector-to-byte conversion. */
  "read-sectors"?: number | undefined;
  /** Completed reads. */
  "read-ios"?: number | undefined;
  /** Merged reads. */
  "read-merges"?: number | undefined;
  /** Sectors written. */
  "write-sectors"?: number | undefined;
  /** Completed writes. */
  "write-ios"?: number | undefined;
  /** Merged writes. */
  "write-merges"?: number | undefined;
  /** Discarded sectors. */
  "discard-sectors"?: number | undefined;
  /** Completed discards. */
  "discard-ios"?: number | undefined;
  /** Merged discards. */
  "discard-merges"?: number | undefined;
  /** Completed flushes. */
  "flush-ios"?: number | undefined;
  /** Read milliseconds. */
  "read-ticks"?: number | undefined;
  /** Write milliseconds. */
  "write-ticks"?: number | undefined;
  /** Discard milliseconds. */
  "discard-ticks"?: number | undefined;
  /** Flush milliseconds. */
  "flush-ticks"?: number | undefined;
  /** Current I/O operations in flight, not a cumulative counter. */
  "ios-pgr"?: number | undefined;
  /** Total I/O milliseconds. */
  "total-ticks"?: number | undefined;
  /** Weighted I/O milliseconds. */
  "weight-ticks"?: number | undefined;
}
/** Guest disk statistics, independent of Proxmox storage allocation. */
export interface GuestDiskStatistics extends GuestRecord {
  /** Guest device name. */
  name: string;
  /** Native device major number. */
  major: number;
  /** Native device minor number. */
  minor: number;
  /** Supported counters; absence remains undefined. */
  counters: Readonly<GuestDiskCounters>;
}
/** Native load averages; Windows QGA emulates these, so they are not universal utilization percentages. */
export interface GuestLoad extends GuestRecord {
  /** Native one-minute load average. */
  oneMinute: number;
  /** Native five-minute load average. */
  fiveMinutes: number;
  /** Native fifteen-minute load average. */
  fifteenMinutes: number;
}
/** Native disk counter names supported by the pinned QGA schema. */
const DISK_COUNTERS: readonly (keyof GuestDiskCounters)[] = [
  "read-sectors",
  "read-ios",
  "read-merges",
  "write-sectors",
  "write-ios",
  "write-merges",
  "discard-sectors",
  "discard-ios",
  "discard-merges",
  "flush-ios",
  "read-ticks",
  "write-ticks",
  "discard-ticks",
  "flush-ticks",
  "ios-pgr",
  "total-ticks",
  "weight-ticks",
];
/** Parses native OS-discriminated CPU statistics while preserving future record types. */
export function guestCPUStatistics(value: unknown): GuestCPUStatistics {
  const data = responseObject(value);
  const type = textField(data, "type");
  if (type !== "linux") {
    return { type, raw: { ...data } };
  }
  return {
    type,
    cpu: numberField(data, "cpu"),
    userMs: numberField(data, "user"),
    niceMs: numberField(data, "nice"),
    systemMs: numberField(data, "system"),
    idleMs: numberField(data, "idle"),
    ioWaitMs: optionalNumber(data, "iowait"),
    irqMs: optionalNumber(data, "irq"),
    softIrqMs: optionalNumber(data, "softirq"),
    stealMs: optionalNumber(data, "steal"),
    guestMs: optionalNumber(data, "guest"),
    guestNiceMs: optionalNumber(data, "guestnice"),
    raw: { ...data },
  };
}
/** Parses native disk counters without defaulting missing fields or inventing rates. */
export function guestDiskStatistics(value: unknown): GuestDiskStatistics {
  const data = responseObject(value);
  const stats = responseObject(data.stats);
  const counters: GuestDiskCounters = {};
  for (const key of DISK_COUNTERS) {
    const counter = optionalNumber(stats, key);
    if (counter !== undefined && (!Number.isInteger(counter) || counter < 0)) {
      throw new ProxmoxResponseError();
    }
    if (counter !== undefined) {
      counters[key] = counter;
    }
  }
  return {
    name: textField(data, "name"),
    major: numberField(data, "major"),
    minor: numberField(data, "minor"),
    counters,
    raw: { ...data },
  };
}
/** Parses all three native load windows without treating them as percentages. */
export function guestLoad(value: unknown): GuestLoad {
  const data = responseObject(value);
  return {
    oneMinute: numberField(data, "load1m"),
    fiveMinutes: numberField(data, "load5m"),
    fifteenMinutes: numberField(data, "load15m"),
    raw: { ...data },
  };
}
