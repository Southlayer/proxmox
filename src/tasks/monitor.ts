import { ProxmoxCapacityError, ProxmoxClosedError } from "../errors.js";
import { TaskPoller } from "./poller.js";
import type { ProxmoxTask } from "./task.js";
import type { TaskSink } from "./monitor-types.js";
import type { TaskMonitoringOptions } from "./monitor-types.js";
import { requireRecord } from "../core/validation.js";
import { taskInteger } from "./contracts.js";
import { throwValidationError } from "../errors.js";

/** Maximum simultaneously observed tasks per client. */
const MAX_ACTIVE_TASKS = 32;
/** Maximum independent local observers for one task. */
const MAX_TASK_OBSERVERS = 64;

/** Registry containing only actively observed tasks, scoped to one client. */
export class TaskMonitor {
  private readonly maxActiveTasks: number;
  private readonly maxObservers: number;
  private readonly pollers = new Map<string, TaskPoller>();
  private readonly counts = new Map<string, number>();
  /** Creates inert state. @param closeSignal - Client-owned shutdown. */
  constructor(
    /** Client shutdown signal; no listener is installed until observation starts. */
    readonly closeSignal: AbortSignal,
    options: TaskMonitoringOptions = {},
  ) {
    requireRecord(options, "parameters");
    if (
      Object.keys(options).some(
        (key) => !["maxActiveTasks", "maxObserversPerTask"].includes(key),
      )
    ) {
      throwValidationError("parameters", "format");
    }
    this.maxActiveTasks = taskInteger(
      options.maxActiveTasks ?? MAX_ACTIVE_TASKS,
      1,
      4096,
    );
    this.maxObservers = taskInteger(
      options.maxObserversPerTask ?? MAX_TASK_OBSERVERS,
      1,
      1024,
    );
    if (
      this.maxActiveTasks < 1 ||
      this.maxActiveTasks > 4096 ||
      this.maxObservers < 1 ||
      this.maxObservers > 1024
    ) {
      throwValidationError("parameters", "range");
    }
  }
  /**
   * Attaches an observer, bounded to 32 tasks and 64 observers per task.
   * @param task - Existing remote operation.
   * @param sink - Nonblocking event channel.
   * @returns Idempotent local detach function.
   */
  attach(task: ProxmoxTask, sink: TaskSink): () => void {
    if (this.closeSignal.aborted) {
      throw new ProxmoxClosedError();
    }
    let poller = this.pollers.get(task.upid);
    const count = this.counts.get(task.upid) ?? 0;
    if (
      count >= this.maxObservers ||
      (!poller && this.pollers.size >= this.maxActiveTasks)
    ) {
      throw new ProxmoxCapacityError();
    }
    const created = !poller;
    if (!poller) {
      poller = new TaskPoller(task, this.closeSignal);
      this.pollers.set(task.upid, poller);
    }
    this.counts.set(task.upid, count + 1);
    poller.add(sink);
    let detached = false;
    /** Deletes idle registry state without retaining an unbounded task history cache. */
    const detach = (): void => {
      if (detached) {
        return;
      }
      detached = true;
      this.counts.set(task.upid, (this.counts.get(task.upid) ?? 1) - 1);
      if (poller.remove(sink) && this.pollers.get(task.upid) === poller) {
        this.pollers.delete(task.upid);
        this.counts.delete(task.upid);
      }
    };
    if (created) {
      // A microtask lets the observer retain its detach function before delivery starts.
      queueMicrotask(() => poller.start());
    }
    return detach;
  }
}
