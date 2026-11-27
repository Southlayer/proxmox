/** Public @southlayer/proxmox/tasks package entry point.
 * @module @southlayer/proxmox/tasks
 */
export { ProxmoxTask } from "./task.js";
export type { TaskMonitoringOptions } from "./monitor-types.js";
export { Tasks, NodeTasks } from "./collection.js";
export { parseUPID } from "./upid.js";
export { parseTaskProgress } from "./progress.js";
export {
  ProxmoxTaskFailureError,
  ProxmoxTaskUnknownError,
  ProxmoxTaskObserverOverflowError,
} from "./errors.js";
export type {
  TaskProgress,
  TaskTransferProgress,
  TaskProgressContext,
  TaskProgressParser,
  TaskWatchOptions,
  TaskWaitOptions,
  TaskProgressOptions,
  TaskEvent,
} from "./monitor-types.js";
export type {
  UpidInfo,
  TaskReference,
  TaskState,
  TaskStatus,
  TaskEntry,
  TaskLogLine,
  TaskLogPage,
  TaskLogOptions,
  TaskListOptions,
} from "./types.js";
