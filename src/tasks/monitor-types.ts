/** Optional operation-specific transfer evidence; missing values are never calculated from guesses. */
export interface TaskTransferProgress {
  /** Exact source-reported transferred bytes, only when safely representable. */ transferredBytes?:
    number | undefined;
  /** Exact source-reported total bytes, only when safely representable. */ totalBytes?:
    number | undefined;
  /** Source-rendered amount with its native unit; may be rounded, never treated as exact bytes. */ nativeTransferred?:
    string | undefined;
  /** Source-rendered target with its native unit; may describe dirty blocks rather than full disks. */ nativeTotal?:
    string | undefined;
  /** Source-rendered read throughput with its native unit, not a calculated rate. */ nativeReadRate?:
    string | undefined;
  /** Source-rendered write throughput with its native unit, not a calculated rate. */ nativeWriteRate?:
    string | undefined;
  /** Guest whose transfer is evidenced by this page, if explicitly identifiable. */ guestId?:
    number | undefined;
}

import type { ReadOptions } from "../shared/data.js";
import type {
  TaskReference,
  TaskStatus,
  TaskState,
  TaskLogLine,
  TaskLogOptions,
} from "./types.js";

/** Progress based on actual operation evidence; null means unknown. */
export interface TaskProgress extends TaskTransferProgress {
  /** Current normalized task lifecycle. */
  status: TaskState;
  /** Reliable percentage, 0–100, or null. */
  percent: number | null;
  /** Reliable percentage of the named transfer phase only; never an aggregate operation percentage. */
  phasePercent?: number | undefined;
  /** True when evidence came from an earlier log page; not a newly observed percentage. */
  retained?: boolean | undefined;
  /** Evidence origin; no universal percentage is invented. */
  source: "api" | "log" | "estimated" | "unknown";
  /** Operation-specific phase, if the parser can establish it. */
  phase?: string | undefined;
}
/** Inputs to a pure, operation-specific parser; never an unbounded full log. */
export interface TaskProgressContext {
  /** Stable task identity. */
  reference: Readonly<TaskReference>;
  /** Current reliable native status. */
  status: Readonly<TaskStatus>;
  /** One bounded log page; parsers must not assume it contains the entire operation. */
  logs: readonly Readonly<TaskLogLine>[];
}
/** Pure synchronous parser extension; exceptions/invalid output degrade to unknown progress. */
export type TaskProgressParser = (
  context: TaskProgressContext,
) => Omit<TaskProgress, "status"> | null;
/** Per-observer monitoring settings; intervals/timeouts are milliseconds. */
export interface TaskWatchOptions extends ReadOptions {
  /** status omits logs; progress reads logs only for a parser; full also delivers logs. watch defaults full, wait defaults status. */
  monitoring?: "status" | "progress" | "full";
  /** Poll interval; default 2000. Fastest active observer sets the next shared interval. */
  interval?: number;
  /** Local monitoring deadline; default unlimited. */
  timeout?: number;
  /** Alias for interval; conflicting values are rejected. */
  intervalMs?: number;
  /** Alias for timeout; conflicting values are rejected. */
  timeoutMs?: number;
  /** Optional evidence parser; no default operation parser is assumed. */
  parser?: TaskProgressParser;
}
/** Wait callbacks are explicit application code and may contain sensitive output. */
export interface TaskWaitOptions extends TaskWatchOptions {
  /** Receives progress serially; slow callbacks can overflow this observer only. */
  onProgress?: (progress: TaskProgress) => void | Promise<void>;
  /** Receives incremental native log lines serially, without automatic console output. */
  onLog?: (line: TaskLogLine) => void | Promise<void>;
}
/** One-shot progress settings; log data is fetched only when a parser is supplied. */
export interface TaskProgressOptions extends TaskLogOptions {
  /** Optional operation-specific evidence parser. */
  parser?: TaskProgressParser;
}
/** Bounded watcher event stream; log reset/unavailability are explicit, never silently hidden. */
export type TaskEvent =
  | {
      /** Event discriminator. */ type: "status";
      /** Current task state. */ data: TaskStatus;
    }
  | {
      /** Event discriminator. */ type: "progress";
      /** Reliable or unknown progress. */ data: TaskProgress;
    }
  | {
      /** Event discriminator. */ type: "log";
      /** Sensitive native line. */ data: TaskLogLine;
    }
  | {
      /** Event discriminator. */ type: "log-reset";
      /** New zero-based cursor. */ data: number;
    }
  | {
      /**
       * Native log content is currently unavailable.
       */
      type: "logs-unavailable";
    }
  | {
      /** Event discriminator. */ type: "terminal";
      /** Final evidence, including failed/unknown. */ data: TaskStatus;
    };
/** Internal shared-poller subscriber contract; callbacks never await application work. */
export interface TaskSink {
  /** Whether this subscriber needs native log evidence. */
  readonly needsLogs: boolean;
  /** Whether this subscriber receives log/reset/unavailable events. */
  readonly deliversLogs: boolean;
  /** Requested interval in milliseconds. */
  readonly interval: number;
  /** Enqueues one event without blocking the shared poller. */
  emit(event: TaskEvent): void;
  /** Computes observer-specific progress from bounded evidence. */
  progress(status: TaskStatus, logs: readonly TaskLogLine[]): void;
  /** Discards evidence after rotation/unavailability before another status is presented. */
  resetProgress(): void;
  /** Ends delivery after queued terminal events, or fails this observer. */
  end(error?: unknown): void;
}
/** Client-local bounded monitoring capacity; transport concurrency is configured separately. */
export interface TaskMonitoringOptions {
  /** Maximum active tasks, default 32; supported range 1–4096. */
  maxActiveTasks?: number;
  /** Maximum observers per task, default 64; supported range 1–1024. */
  maxObserversPerTask?: number;
}
