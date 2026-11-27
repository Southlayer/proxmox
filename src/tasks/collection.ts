import type { RawApi } from "../core/client.js";
import type { ReadOptions } from "../shared/data.js";
import { responseArray, validateNodeName } from "../shared/data.js";
import { ProxmoxTask } from "./task.js";
import { parseTaskReference } from "./upid.js";
import { parseTaskEntry, listParameters } from "./contracts.js";
import type { TaskEntry, TaskListOptions, TaskReference } from "./types.js";
import { TaskMonitor } from "./monitor.js";
import type { TaskMonitoringOptions } from "./monitor-types.js";
import { requireRecord } from "../core/validation.js";
import { throwValidationError } from "../errors.js";

/** Existing cluster task access; no background monitoring is started by construction. */
export class Tasks {
  /** Client shutdown for explicit operation adapters; reading this signal starts no polling. */
  get closeSignal(): AbortSignal {
    return this.monitor.closeSignal;
  }
  private readonly monitor: TaskMonitor;
  /**
   * Creates inert task access.
   * @param raw - Shared authenticated API.
   * @param closeSignal - Client shutdown; standalone collections own their lifecycle.
   */
  constructor(
    private readonly raw: RawApi,
    closeSignal: AbortSignal = new AbortController().signal,
    options: TaskMonitoringOptions = {},
  ) {
    this.monitor = new TaskMonitor(closeSignal, options);
  }
  /** Restores a task without resubmitting work. @param upid - Native task identifier. */
  fromUPID(upid: string): ProxmoxTask {
    return new ProxmoxTask(this.raw, upid, this.monitor);
  }
  /** Validates persisted identity and restores an inert handle. */
  fromReference(reference: TaskReference): ProxmoxTask {
    return this.fromUPID(parseTaskReference(reference).upid);
  }
  /** Lists recent visible cluster tasks; upstream supports no pagination or filters here. */
  async list(options: ReadOptions = {}): Promise<TaskEntry[]> {
    requireRecord(options, "request");
    if (Object.keys(options).some((key) => key !== "signal")) {
      throwValidationError("parameters", "format");
    }
    return responseArray(
      await this.raw.get(["cluster", "tasks"], options),
      parseTaskEntry,
    );
  }
  /** Creates a node history scope without fetching anything. */
  forNode(node: string): NodeTasks {
    validateNodeName(node);
    return new NodeTasks(this.raw, node);
  }
}
/** Node task history with native pagination and filters. */
export class NodeTasks {
  /** Creates a node scope. @param raw - Shared native access. @param node - Validated node name. */
  constructor(
    private readonly raw: RawApi,
    private readonly node: string,
  ) {
    validateNodeName(node);
  }
  /**
   * Lists visible archived/active tasks; defaults follow the native archive endpoint.
   * @param options - Explicit native filters mapped to query parameters.
   * @returns One task history page; limit zero remains zero.
   */
  async list(options: TaskListOptions = {}): Promise<TaskEntry[]> {
    const parameters = listParameters(options);
    return responseArray(
      await this.raw.get(["nodes", this.node, "tasks"], {
        ...options,
        parameters,
      }),
      parseTaskEntry,
    );
  }
}
