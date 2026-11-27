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

/** Handle for an existing remote operation; construction never submits or polls work. */
export class ProxmoxTask {
  /** Immutable metadata derived from the validated UPID. */
  readonly info: Readonly<UpidInfo>;
  /** Creates an inert task handle. @param raw - Authenticated access. @param upid - Existing native identifier. */
  constructor(
    private readonly raw: RawApi,
    upid: string,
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
}
