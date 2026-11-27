import { performance } from "node:perf_hooks";
import {
  ProxmoxCancellationError,
  ProxmoxClosedError,
  ProxmoxTimeoutError,
  throwValidationError,
} from "../errors.js";
import { requireRecord, validateSignal } from "../core/validation.js";
import { waitForOperation } from "../core/cancellation.js";
import { taskInteger } from "./contracts.js";
import { TaskEventQueue } from "./event-queue.js";
import { evaluateTaskProgress } from "./progress.js";
import type { ProxmoxTask } from "./task.js";
import type { TaskMonitor } from "./monitor.js";
import type { TaskStatus, TaskLogLine } from "./types.js";
import type { TaskEvent, TaskWatchOptions, TaskSink } from "./monitor-types.js";

/** Default polling cadence in milliseconds. */
const DEFAULT_INTERVAL_MS = 2000;
/** Maximum delay supported by Node timers. */
const MAX_TIMER_MS = 2_147_483_647;

/** Custom iterator supporting immediate return even while next() waits for an event. */
export class TaskObserver
  implements AsyncIterableIterator<TaskEvent>, TaskSink
{
  /** Requested cadence in milliseconds. */
  readonly interval: number;
  /** Reads logs only for full delivery or an explicitly requested parser. */
  readonly needsLogs: boolean;
  /** Full monitoring delivers native log events. */
  readonly deliversLogs: boolean;
  private latestProgress: import("./monitor-types.js").TaskProgress | undefined;
  private readonly options: TaskWatchOptions;
  private readonly queue = new TaskEventQueue();
  private readonly deadline = new AbortController();
  private readonly signal: AbortSignal;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private deadlineAt = Infinity;
  private unsubscribe: (() => void) | undefined;
  private started = false;
  private returned = false;
  private ended = false;
  /**
   * Validates options without starting timers or I/O.
   * @param task - Existing operation handle.
   * @param monitor - Shared client registry.
   * @param options - Caller-local settings.
   * @param keepDeadline - Wait callbacks keep their local deadline until they finish.
   */
  constructor(
    private readonly task: ProxmoxTask,
    private readonly monitor: TaskMonitor,
    options: TaskWatchOptions,
    private readonly keepDeadline = false,
  ) {
    requireRecord(options, "request");
    validateSignal(options.signal);
    if (
      options.monitoring !== undefined &&
      options.monitoring !== "status" &&
      options.monitoring !== "progress" &&
      options.monitoring !== "full"
    ) {
      throwValidationError("parameters", "format");
    }
    const mode = options.monitoring ?? "full";
    if (mode === "status" && options.parser !== undefined) {
      throwValidationError("parameters", "format");
    }
    this.deliversLogs = mode === "full";
    this.needsLogs = this.deliversLogs || options.parser !== undefined;
    for (const field of ["interval", "intervalMs"] as const) {
      if (options[field] !== undefined) {
        taskInteger(options[field], 1, MAX_TIMER_MS);
      }
    }
    for (const field of ["timeout", "timeoutMs"] as const) {
      if (options[field] !== undefined) {
        taskInteger(options[field], 0, MAX_TIMER_MS);
      }
    }
    if (
      (options.interval !== undefined &&
        options.intervalMs !== undefined &&
        options.interval !== options.intervalMs) ||
      (options.timeout !== undefined &&
        options.timeoutMs !== undefined &&
        options.timeout !== options.timeoutMs) ||
      (options.parser !== undefined && typeof options.parser !== "function")
    ) {
      throwValidationError("parameters", "format");
    }
    this.options = { ...options };
    this.interval = taskInteger(
      options.interval ?? options.intervalMs ?? DEFAULT_INTERVAL_MS,
      1,
      MAX_TIMER_MS,
    );
    const timeout = options.timeout ?? options.timeoutMs;
    if (timeout !== undefined) {
      taskInteger(timeout, 0, MAX_TIMER_MS);
    }
    this.signal = AbortSignal.any([
      monitor.closeSignal,
      this.deadline.signal,
      ...(options.signal ? [options.signal] : []),
    ]);
  }
  /** Returns this iterator without starting monitoring. */
  [Symbol.asyncIterator](): AsyncIterableIterator<TaskEvent> {
    return this;
  }
  /** Starts on the first read; cancellation stops only this local observer. */
  async next(): Promise<IteratorResult<TaskEvent>> {
    if (this.returned) {
      return { done: true, value: undefined };
    }
    if (!this.started) {
      this.start();
    }
    if (performance.now() >= this.deadlineAt) {
      this.deadline.abort();
    }
    if (this.signal.aborted) {
      this.end(this.abortError());
    }
    const result = await this.queue.next();
    if (result.done) {
      this.cleanup();
    }
    return result;
  }
  /** Stops this observer immediately and releases a pending next() without waiting for another tick. */
  async return(): Promise<IteratorResult<TaskEvent>> {
    this.returned = true;
    this.queue.end(undefined, true);
    this.cleanup();
    return { done: true, value: undefined };
  }
  /** Enqueues without blocking the poller; overflow removes only this observer. */
  emit(event: TaskEvent): void {
    if (
      ["log", "log-reset", "logs-unavailable"].includes(event.type) &&
      !this.deliversLogs
    ) {
      return;
    }
    try {
      this.queue.push(event);
    } catch (error) {
      this.end(error);
    }
  }
  /** Computes observer-specific progress from a bounded page of log evidence. */
  progress(status: TaskStatus, logs: readonly TaskLogLine[]): void {
    if (this.options.monitoring === "status") {
      return;
    }
    const { progress, retain } = evaluateTaskProgress(
      { reference: this.task.toJSON(), status, logs },
      this.options.parser,
    );
    if (
      status.state !== "running" ||
      (!retain && progress.source === "unknown")
    ) {
      this.latestProgress = undefined;
    }
    if (progress.source !== "unknown") {
      this.latestProgress = progress;
    }
    const evidence = this.latestProgress ?? progress;
    this.emit({
      type: "progress",
      data: {
        ...evidence,
        status: status.state,
        retained: evidence !== progress,
      },
    });
  }
  /** Clears cached evidence when native logs become unavailable or start a new generation. */
  resetProgress(): void {
    this.latestProgress = undefined;
  }
  /** Ends after queued terminal events, or discards output on local failure. */
  end(error?: unknown): void {
    this.ended = true;
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.signal.removeEventListener("abort", this.onAbort);
    if (!this.keepDeadline || error !== undefined) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
    this.queue.end(error);
  }
  /** Waits for an application callback without letting it defeat local deadlines. */
  async invoke(callback: Promise<void>): Promise<void> {
    try {
      await waitForOperation(callback, this.signal, this.monitor.closeSignal);
    } catch (error) {
      if (this.signal.aborted) {
        throw this.abortError();
      }
      throw error;
    }
  }
  /** Creates owned timeout/listener state only when a consumer requests an event. */
  private start(): void {
    this.started = true;
    const timeout = this.options.timeout ?? this.options.timeoutMs;
    if (timeout !== undefined) {
      this.deadlineAt = performance.now() + timeout;
      // Deadline ownership is per observer, never per shared remote operation.
      this.timer = setTimeout(() => this.deadline.abort(), timeout);
    }
    if (performance.now() >= this.deadlineAt) {
      this.deadline.abort();
    }
    if (this.signal.aborted) {
      this.end(this.abortError());
      return;
    }
    this.signal.addEventListener("abort", this.onAbort, { once: true });
    try {
      this.unsubscribe = this.monitor.attach(this.task, this);
      if (this.ended || this.returned) {
        this.unsubscribe();
        this.unsubscribe = undefined;
      }
    } catch (error) {
      this.end(error);
    }
  }
  /** Delivers local cancellation without issuing remote DELETE. */
  private readonly onAbort = (): void => {
    this.end(this.abortError());
  };
  /** Separates shutdown, local deadline and caller cancellation from remote task state. */
  private abortError():
    ProxmoxClosedError | ProxmoxTimeoutError | ProxmoxCancellationError {
    if (this.monitor.closeSignal.aborted) {
      return new ProxmoxClosedError();
    }
    if (this.options.signal?.aborted) {
      return new ProxmoxCancellationError();
    }
    if (this.deadline.signal.aborted) {
      return new ProxmoxTimeoutError();
    }
    return new ProxmoxCancellationError();
  }
  /** Releases all resources owned by this local iterator. */
  private cleanup(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    this.signal.removeEventListener("abort", this.onAbort);
    this.unsubscribe?.();
    this.unsubscribe = undefined;
  }
}
