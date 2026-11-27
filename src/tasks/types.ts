import type { ReadOptions } from "../shared/data.js";

/** Validated native UPID metadata; numeric timestamps use Unix seconds. */
export interface UpidInfo {
  /** Native task identifier. */
  upid: string;
  /** Execution node. */
  node: string;
  /** Host process ID, not a guest PID. */
  pid: number;
  /** Native process-start tick value; may exceed 32 bits. */
  pstart: number;
  /** Unix start time in seconds. */
  starttime: number;
  /** Operation type, such as vzdump. */
  type: string;
  /** Native operation ID, which may be empty. */
  id: string;
  /** Native owner identity; not an authentication credential. */
  user: string;
}
/** Stable, credential-free task identity suitable for persistence. */
export interface TaskReference {
  /** Reference format version. */
  version: 1;
  /** Native UPID. */
  upid: string;
  /** Execution node, verified against the UPID. */
  node: string;
}
/** Normalized task lifecycle; remote cancellation is not inferred from a DELETE response. */
export type TaskState = "running" | "succeeded" | "failed" | "unknown";
/** Parsed native status and reliable lifecycle evidence. */
export interface TaskStatus extends UpidInfo {
  /** Normalized state. */
  state: TaskState;
  /** Native running/stopped or future status string. */
  status: string;
  /** Native exit text; may contain sensitive remote output. Never logged automatically. */
  exitstatus?: string | undefined;
  /** True when the task succeeded with native WARNINGS status. */
  warnings: boolean;
}
/** Native task history record; status is exit text or RUNNING, not the status endpoint enum. */
export interface TaskEntry extends UpidInfo {
  /** Native archive/recent status, if present. */
  status?: string | undefined;
  /** Unix completion time in seconds, if supplied. */
  endtime?: number | undefined;
}
/** Native log line, using one-based numbers. */
export interface TaskLogLine {
  /** Native line number. */
  n: number;
  /** Sensitive log text; never logged automatically. */
  t: string;
}
/** Bounded native log page. */
export interface TaskLogPage {
  /** Native lines excluding the upstream empty/unreadable-file placeholders. */
  lines: readonly TaskLogLine[];
  /** Zero-based offset for the next request. */
  nextOffset: number;
  /** Native total, when the transport preserves response envelope metadata. */
  total: number | undefined;
  /** Whether native log content is unavailable rather than simply empty. */
  unavailable: boolean;
}
/** Safe log pagination. Native limit=0 means unbounded and is intentionally rejected. */
export interface TaskLogOptions extends ReadOptions {
  /** Zero-based upstream start offset; default zero. */
  offset?: number;
  /** Page size, 1–1000; default 50. */
  limit?: number;
}
/** Native node task history filters. Cluster recent task listing accepts only cancellation. */
export interface TaskListOptions extends ReadOptions {
  /** Zero-based native start offset. */
  offset?: number;
  /** Number of entries, 0–1000; zero returns none. */
  limit?: number;
  /** Case-insensitive native userfilter. */
  user?: string;
  /** Exact native operation typefilter. */
  type?: string;
  /** Guest ID filter. */
  vmid?: number;
  /** Native history source; default archive. */
  source?: "archive" | "active" | "all";
  /** Unix start-time lower bound in seconds. */
  since?: number;
  /** Unix start-time upper bound in seconds. */
  until?: number;
  /** Native errors filter; false is preserved. */
  errors?: boolean;
  /** Native status categories; errors=true takes precedence upstream. */
  statuses?: readonly ("ok" | "warning" | "error" | "unknown")[];
}
