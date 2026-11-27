/** Public @southlayer/proxmox/backups package entry point.
 * @module @southlayer/proxmox/backups
 */
export { Backups, NodeBackups, VMBackup } from "./backups.js";
export { BackupJobs, BackupJob } from "./jobs.js";
export { StorageBackupPruning } from "./pruning.js";
export type {
  BackupRetention,
  BackupPerformance,
  BackupOptions,
  BackupSelection,
  NodeBackupConfiguration,
  BackupJobConfiguration,
  BackupJobUpdate,
  BackupJobInfo,
  BackupJobWriteOptions,
  BackupPruneOptions,
  BackupPruneEntry,
} from "./types.js";

export {
  backupProgress,
  restoreProgress,
  storageUploadProgress,
  storageDownloadProgress,
} from "./progress.js";
export type { BackupProgressEvidence } from "./progress.js";
