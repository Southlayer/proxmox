import type { RawApi } from "../core/client.js";
import { ProxmoxResponseError } from "../errors.js";
import type { ReadOptions } from "../shared/data.js";
import { parseUPID } from "./upid.js";
import { parseTaskStatus, logParameters, parseLogPage } from "./contracts.js";
import type {
  TaskReference,
  TaskStatus,
  UpidInfo,
  TaskLogOptions,
  TaskLogPage,
} from "./types.js";
import { TaskMonitor } from "./monitor.js";
import { TaskObserver } from "./observer.js";
import { parseTaskProgress } from "./progress.js";
import { ProxmoxTaskFailureError, ProxmoxTaskUnknownError } from "./errors.js";
import { requireRecord } from "../core/validation.js";
import { throwValidationError } from "../errors.js";
import type {
  TaskEvent,
  TaskWatchOptions,
  TaskWaitOptions,
  TaskProgress,
  TaskProgressOptions,
} from "./monitor-types.js";

/** Validates optional evidence parsers without weakening the public callback type. */
function validateProgressOptions(options: TaskProgressOptions): void {
  requireRecord(options, "request");
  if (options.parser !== undefined && typeof options.parser !== "function") {
    throwValidationError("parameters", "type");
  }
}

/** Handle for an existing remote operation; construction never submits or polls work. */
export class ProxmoxTask {
  /** Immutable metadata derived from the validated UPID. */
  readonly info: Readonly<UpidInfo>;
  /**
   * Creates an inert handle; prefer client.tasks factories for shared lifecycle/polling.
   * @param raw - Authenticated native access.
   * @param upid - Existing identifier, not a request to submit work.
   * @param monitor - Client-local registry; factories supply shared shutdown-aware polling.
   * @throws {ProxmoxValidationError} For malformed UPIDs.
   * @internal Resource factories supply client-owned dependencies.
   */
  constructor(
    private readonly raw: RawApi,
    upid: string,
    private readonly monitor = new TaskMonitor(new AbortController().signal),
  ) {
    this.info = parseUPID(upid);
  }
  /** Native identifier; safe to persist, but includes owner identity. */
  get upid(): string {
    return this.info.upid;
  }
  /** Node executing this task. */
  get node(): string {
    return this.info.node;
  }
  /**
   * Reads task status. Owners can read their tasks; others need node Sys.Audit.
   * @param options - Local cancellation.
   * @returns Evidence-based state with native exit status retained.
   */
  async status(options: ReadOptions = {}): Promise<TaskStatus> {
    return parseTaskStatus(
      await this.raw.get(
        ["nodes", this.node, "tasks", this.upid, "status"],
        options,
      ),
      this.upid,
    );
  }
  /** Reads current result evidence; returns undefined while the task is still running. */
  async result(options: ReadOptions = {}): Promise<TaskStatus | undefined> {
    const status = await this.status(options);
    return status.state === "running" ? undefined : status;
  }
  /**
   * Reads one bounded log page; log text can contain secrets and is never logged automatically.
   * @param options - Offset, bounded page size and local cancellation.
   * @returns Native one-based lines and next zero-based offset; total when available.
   */
  async logs(options: TaskLogOptions = {}): Promise<TaskLogPage> {
    const parameters = logParameters(options);
    const result = await this.raw.get(
      ["nodes", this.node, "tasks", this.upid, "log"],
      { ...options, parameters, responseEnvelope: true },
    );
    return parseLogPage(result, parameters.start, parameters.limit);
  }
  /**
   * Explicitly requests remote cancellation; owner or node Sys.Modify is required.
   * @param options - Local I/O cancellation only.
   * @returns When the DELETE request is accepted, not when the task has stopped.
   * @throws {ProxmoxError} Unknown write outcomes require reconciliation; no retry occurs.
   */
  async cancel(options: ReadOptions = {}): Promise<void> {
    const result = await this.raw.delete(
      ["nodes", this.node, "tasks", this.upid],
      options,
    );
    if (result !== null) {
      throw new ProxmoxResponseError(true);
    }
  }
  /** Returns credential-free identity only, without endpoint/session/log data. */
  toJSON(): TaskReference {
    return { version: 1, upid: this.upid, node: this.node };
  }
  /**
   * Creates an idle iterator; polling starts only on its first next().
   * @param options - Local cadence, deadline, cancellation and evidence parser.
   * @returns Local subscription sharing one poller per active task.
   */
  watch(options: TaskWatchOptions = {}): AsyncIterableIterator<TaskEvent> {
    return new TaskObserver(this, this.monitor, options);
  }
  /**
   * Waits for reliable success and terminal log drain; never cancels remote work.
   * @param options - Local settings and optional serial application callbacks.
   * @returns Final success, including native warning success.
   * @throws {ProxmoxTaskFailureError} For failed remote execution.
   * @throws {ProxmoxTaskUnknownError} For terminal state without reliable exit evidence.
   */
  async wait(options: TaskWaitOptions = {}): Promise<TaskStatus> {
    requireRecord(options, "request");
    if (
      (options.onLog !== undefined && typeof options.onLog !== "function") ||
      (options.onProgress !== undefined &&
        typeof options.onProgress !== "function")
    ) {
      throwValidationError("parameters", "type");
    }
    let monitoring = options.monitoring;
    if (monitoring === undefined) {
      monitoring = "status";
      if (options.onLog) {
        monitoring = "full";
      } else if (options.parser || options.onProgress) {
        monitoring = "progress";
      }
    }
    if (
      monitoring !== "status" &&
      monitoring !== "progress" &&
      monitoring !== "full"
    ) {
      throwValidationError("parameters", "format");
    }
    if (options.onLog && monitoring !== "full") {
      throwValidationError("parameters", "format");
    }
    const observer = new TaskObserver(
      this,
      this.monitor,
      { ...options, monitoring },
      true,
    );
    try {
      for await (const event of observer) {
        if (event.type === "log" && options.onLog) {
          await observer.invoke(Promise.resolve(options.onLog(event.data)));
        }
        if (event.type === "progress" && options.onProgress) {
          await observer.invoke(
            Promise.resolve(options.onProgress(event.data)),
          );
        }
        if (event.type === "terminal") {
          if (event.data.state === "succeeded") {
            return event.data;
          }
          if (event.data.state === "failed") {
            throw new ProxmoxTaskFailureError(this.toJSON());
          }
          throw new ProxmoxTaskUnknownError(this.toJSON());
        }
      }
      throw new ProxmoxTaskUnknownError(this.toJSON());
    } finally {
      await observer.return();
    }
  }
  /**
   * Reads progress once; log evidence is fetched only when a parser is supplied.
   * @param options - Optional operation-specific parser and bounded log page.
   * @returns Null percentage unless reliable evidence is supplied.
   */
  async progress(options: TaskProgressOptions = {}): Promise<TaskProgress> {
    validateProgressOptions(options);
    const status = await this.status(options);
    const logs = options.parser ? (await this.logs(options)).lines : [];
    return parseTaskProgress(
      { reference: this.toJSON(), status, logs },
      options.parser,
    );
  }
}
