/** Public @southlayer/proxmox/guest-agent package entry point.
 * @module @southlayer/proxmox/guest-agent
 */
export { GuestAgent } from "./agent.js";
export type {
  GuestCPUStatistics,
  GuestDiskStatistics,
  GuestDiskCounters,
  GuestLoad,
} from "./statistics.js";
export {
  ProxmoxGuestExecutionTimeoutError,
  ProxmoxGuestExecutionCancellationError,
} from "./execution.js";
export type { GuestExecutionResult } from "./execution.js";
export { ProxmoxGuestProcessStaleError } from "./process-registry.js";
export { GuestProcess, ProxmoxGuestProcessError } from "./process.js";
export { GuestFiles } from "./files.js";
export type { GuestWaitOptions } from "./polling.js";
export type { GuestProcessStatus, GuestProcessWaitOptions } from "./process.js";
export type { GuestFileContent, GuestFileReadOptions } from "./files.js";
export type {
  GuestUser,
  GuestTimezone,
  GuestDisk,
  GuestOnlineResource,
} from "./information.js";
export type {
  GuestRecord,
  GuestCommand,
  GuestCapabilities,
  GuestOSInfo,
  GuestIPAddress,
  GuestNetworkInterface,
  GuestFilesystem,
  GuestHostname,
} from "./types.js";

export { ProxmoxGuestExecutionClosedError } from "./execution.js";
