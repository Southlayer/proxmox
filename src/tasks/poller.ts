import {
  setTimeout as delay,
  setImmediate as yieldToLoop,
} from "node:timers/promises";
import { createHash } from "node:crypto";
import { ProxmoxError, ProxmoxResponseError } from "../errors.js";
import type { ProxmoxTask } from "./task.js";
import type { TaskSink, TaskEvent } from "./monitor-types.js";
import type { TaskStatus, TaskLogLine } from "./types.js";

/** Bounded native page size per read/parser invocation. */
const LOG_PAGE_SIZE = 50;
/** Running tasks yield between ticks after this many pages. */
const RUNNING_PAGE_BUDGET = 2;
/** Maximum consecutive transient read retries. */
const MAX_READ_RETRIES = 3;
/** Backoff ceiling, in milliseconds; never shortens requested cadence. */
const MAX_BACKOFF_MS = 30_000;

/** Shared active task polling; retained only while subscribers exist. */
export class TaskPoller {
  private readonly sinks = new Set<TaskSink>();
  private readonly stop = new AbortController();
  private readonly signal: AbortSignal;
  private offset = 0;
  private anchor: string | undefined;
  private latest: TaskStatus | undefined;
  private wake: AbortController | undefined;
  /**
   * Creates an idle poller without timers or I/O.
   * @param task - Existing operation handle.
   * @param closeSignal - Client shutdown.
   */
  constructor(
    private readonly task: ProxmoxTask,
    closeSignal: AbortSignal,
  ) {
    this.signal = AbortSignal.any([closeSignal, this.stop.signal]);
  }
  /** Adds a subscriber, replaying status only; historical logs require explicit reads. */
  add(sink: TaskSink): void {
    this.sinks.add(sink);
    this.wake?.abort();
    if (this.latest) {
      sink.emit({ type: "status", data: this.latest });
      sink.progress(this.latest, []);
    }
  }
  /** Removes one subscriber, aborting local polling when the last observer leaves. */
  remove(sink: TaskSink): boolean {
    this.sinks.delete(sink);
    if (this.sinks.size === 0) {
      this.stop.abort();
    }
    return this.sinks.size === 0;
  }
  /** Starts explicitly requested monitoring; all terminal errors are delivered to subscribers. */
  start(): void {
    // The detached shared loop always has a rejection handler.
    void this.run().catch((error: unknown) => {
      for (const sink of [...this.sinks]) {
        sink.end(error);
      }
    });
  }
  /** Selects the fastest active observer without creating overlapping polling requests. */
  private interval(): number {
    let interval = Infinity;
    for (const sink of this.sinks) {
      interval = Math.min(interval, sink.interval);
    }
    return interval;
  }
  /** Broadcasts bounded evidence without awaiting slow consumer callbacks. */
  private emit(event: TaskEvent): void {
    for (const sink of [...this.sinks]) {
      sink.emit(event);
    }
  }
  /** Reads log totals and first-line evidence to detect observable truncation/rotation. */
  private async checkRotation(): Promise<void> {
    if (this.offset === 0) {
      return;
    }
    const page = await this.task.logs({
      offset: 0,
      limit: 1,
      signal: this.signal,
    });
    const line = page.lines[0];
    const anchor =
      line === undefined
        ? undefined
        : createHash("sha256").update(line.t).digest("hex");
    if (
      (page.total !== undefined && page.total < this.offset) ||
      (anchor !== undefined &&
        this.anchor !== undefined &&
        anchor !== this.anchor)
    ) {
      this.resetLogs();
    }
  }
  /** Drains bounded pages, continuing to EOF before emitting any terminal event. */
  private async readLogs(status: TaskStatus): Promise<void> {
    await this.checkRotation();
    let pages = 0;
    while (!this.signal.aborted && this.sinks.size > 0) {
      const page = await this.task.logs({
        offset: this.offset,
        limit: LOG_PAGE_SIZE,
        signal: this.signal,
      });
      // Rotation can happen after the prefix probe but before this page is read.
      if (
        !page.unavailable &&
        page.total !== undefined &&
        page.total < this.offset
      ) {
        this.resetLogs();
        continue;
      }
      if (page.unavailable) {
        this.clearProgress();
        this.emit({ type: "logs-unavailable" });
      }
      const previous = this.offset;
      this.consumeLines(page.lines);
      for (const sink of [...this.sinks]) {
        sink.progress(status, page.lines);
      }
      pages++;
      const more =
        page.total === undefined
          ? page.lines.length === LOG_PAGE_SIZE
          : this.offset < page.total;
      if (!more || page.unavailable) {
        return;
      }
      if (previous === this.offset) {
        throw new ProxmoxResponseError();
      }
      if (status.state === "running" && pages >= RUNNING_PAGE_BUDGET) {
        return;
      }
      // Fast local transports must still give consumers/event-loop work a turn between pages.
      await yieldToLoop(undefined, { signal: this.signal });
    }
  }
  /** Starts a new observed log generation without silently treating old offsets as EOF. */
  private resetLogs(): void {
    this.clearProgress();
    this.offset = 0;
    this.anchor = undefined;
    this.emit({ type: "log-reset", data: 0 });
  }
  /** Discards per-observer progress evidence independently of remote operation lifecycle. */
  private clearProgress(): void {
    for (const sink of [...this.sinks]) {
      sink.resetProgress();
    }
  }
  /** Optional logs cannot turn reliable remote success into failure; status polling remains authoritative. */
  private async collectEvidence(status: TaskStatus): Promise<void> {
    if (![...this.sinks].some((sink) => sink.needsLogs)) {
      for (const sink of [...this.sinks]) {
        sink.progress(status, []);
      }
      return;
    }
    try {
      await this.readLogs(status);
    } catch (error) {
      if (this.signal.aborted) {
        throw error;
      }
      this.clearProgress();
      this.emit({ type: "logs-unavailable" });
      for (const sink of [...this.sinks]) {
        sink.progress(status, []);
      }
    }
  }
  /** Advances the cursor exactly once per contiguous line, suppressing duplicate deliveries. */
  private consumeLines(lines: readonly TaskLogLine[]): void {
    for (const line of lines) {
      if (line.n <= this.offset) {
        continue;
      }
      if (line.n !== this.offset + 1) {
        throw new ProxmoxResponseError();
      }
      if (line.n === 1) {
        this.anchor = createHash("sha256").update(line.t).digest("hex");
      }
      this.offset = line.n;
      this.emit({ type: "log", data: line });
    }
  }
  /** Retries only bounded transient read failures; never resubmits the remote operation. */
  private transient(error: unknown): boolean {
    return (
      error instanceof ProxmoxError &&
      (["connection", "timeout", "capacity"].includes(error.code) ||
        (error.code === "api" &&
          error.status !== undefined &&
          (error.status === 429 || error.status >= 500)))
    );
  }
  /** Waits without overlapping reads; new observers can wake a slower existing cadence. */
  private async pause(failures: number): Promise<void> {
    this.wake = new AbortController();
    const interval = this.interval();
    let duration = interval;
    if (failures > 0) {
      duration = Math.max(
        interval,
        Math.min(MAX_BACKOFF_MS, interval * 2 ** failures),
      );
    }
    const signal = AbortSignal.any([this.signal, this.wake.signal]);
    try {
      await delay(duration, undefined, { signal });
    } catch (error) {
      if (this.signal.aborted) {
        throw error;
      }
    } finally {
      this.wake = undefined;
    }
  }
  /** Polls sequentially with bounded backoff, ending on terminal evidence or subscriber exit. */
  private async run(): Promise<void> {
    let failures = 0;
    while (this.sinks.size > 0 && !this.signal.aborted) {
      try {
        const status = await this.task.status({ signal: this.signal });
        this.latest = status;
        this.emit({ type: "status", data: status });
        if (status.state !== "running") {
          // Status-only observers need not wait for another observer's optional log drain.
          for (const sink of [...this.sinks]) {
            if (!sink.needsLogs) {
              sink.progress(status, []);
              sink.emit({ type: "terminal", data: status });
              sink.end();
            }
          }
        }
        await this.collectEvidence(status);
        failures = 0;
        if (status.state !== "running") {
          this.emit({ type: "terminal", data: status });
          for (const sink of [...this.sinks]) {
            sink.end();
          }
          return;
        }
      } catch (error) {
        if (
          this.signal.aborted ||
          !this.transient(error) ||
          ++failures > MAX_READ_RETRIES
        ) {
          throw error;
        }
      }
      if (this.sinks.size > 0 && !this.signal.aborted) {
        await this.pause(failures);
      }
    }
  }
}
