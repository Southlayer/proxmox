import type { ReadOptions } from "../../shared/data.js";
/** Native backup retention, not a local scheduling or automatic cleanup policy. */
export interface BackupRetention {
  /** Keep every backup; true conflicts with other retention fields. */ keepAll?: boolean;
  /** Keep the newest N backups. */ keepLast?: number;
  /** Keep newest backups from N distinct hours. */ keepHourly?: number;
  /** Keep newest backups from N distinct days. */ keepDaily?: number;
  /** Keep newest backups from N distinct weeks. */ keepWeekly?: number;
  /** Keep newest backups from N distinct months. */ keepMonthly?: number;
  /** Keep newest backups from N distinct years. */ keepYearly?: number;
}
/** Native backup performance limits, requiring Sys.Modify on /. */
export interface BackupPerformance {
  /** Concurrent VM I/O workers, 1–256. */ maxWorkers?: number;
  /** Maximum PBS container catalogue entries in memory, positive integer. */ pbsEntriesMax?: number;
}
/** Explicit vzdump settings. Server defaults apply only where documented; pruning defaults off in this SDK. */
export interface BackupOptions {
  /** Existing target backup storage. */ storage: string;
  /** snapshot avoids deliberate shutdown; suspend/stop explicitly affect guest execution. */ mode?:
    "snapshot" | "suspend" | "stop";
  /** Native compressor; none maps to native 0. */ compression?:
    "none" | "gzip" | "lzo" | "zstd";
  /** I/O bandwidth in KiB/s; zero means native unlimited. */ bandwidthKiB?: number;
  /** Native I/O scheduling priority, 0–8. */ ioPriority?: number;
  /** Zstd compressor threads; zero uses half the cores natively. */ zstdThreads?: number;
  /** Gzip pigz threads; zero disables pigz. */ pigzThreads?: number;
  /** Native per-backup performance controls. */ performance?: BackupPerformance;
  /** Native retention preferences; alone never enables pruning. */ retention?: BackupRetention;
  /** Explicitly allow native post-backup pruning; default false on creation. Destructive. */ pruneAfterBackup?: boolean;
  /** Protect new backups when the backend supports protection. */ protected?: boolean;
  /** Native single-line notes template, e.g. {{guestname}}. */ notes?: string;
  /** Native notification selection; no SDK-owned email is sent. */ notificationMode?:
    "auto" | "legacy-sendmail" | "notification-system" | "none";
  /** Native stop wait in minutes. */ stopWaitMinutes?: number;
  /** Native lock wait in minutes. */ lockWaitMinutes?: number;
}
/** Explicit guest selection for node backups and cluster schedules. */
export interface BackupSelection {
  /** Explicit guest IDs; mutually exclusive with all/pool. */ vmids?: readonly number[];
  /** Select all eligible guests; exclude may narrow it. */ all?: boolean;
  /** Native resource pool selection, mutually exclusive with vmids/all. */ pool?: string;
  /** Excluded guest IDs, only with all:true. */ exclude?: readonly number[];
}
/** One-shot backup selection on the explicitly requesting node. */
export type NodeBackupConfiguration = BackupOptions & BackupSelection;
/** Cluster-wide native backup schedule, not a local cron process. */
export interface BackupJobConfiguration extends BackupOptions, BackupSelection {
  /** Explicit stable native job identity. */ id: string;
  /** Native PVE calendar expression, up to 128 characters. Validated by PVE. */ schedule: string;
  /** Optional restriction to one Proxmox node. */ node?: string;
  /** Enable/disable the native scheduler entry. */ enabled?: boolean;
  /** Native missed-run behavior. */ repeatMissed?: boolean;
  /** Human-readable job description. */ comment?: string;
}
/** Partial scheduled job update; changing selection requires an explicit coherent replacement. */
export type BackupJobUpdate = Partial<Omit<BackupJobConfiguration, "id">>;
/** Native scheduled job evidence, not evidence of a running or successful backup. */
export interface BackupJobInfo {
  /** Native job identifier. */ id: string;
  /** Native schedule expression. */ schedule?: string | undefined;
  /** Native scheduler enabled state. */ enabled?: boolean | undefined;
  /** Next scheduled time, seconds since Unix epoch, if supplied by list. */ nextRun?:
    number | undefined;
  /** Complete native configuration/scheduling metadata. */ raw: Readonly<
    Record<string, unknown>
  >;
}
/** Native prune selection. Preview is not a reservation of the subsequent deletion set. */
export interface BackupPruneOptions extends ReadOptions {
  /** Explicit retention override; required for destructive prune. */ retention?: BackupRetention;
  /** Optional guest filter. */ vmid?: number;
  /** Optional native guest type. */ type?: "qemu" | "lxc";
}
/** Native prune decision for one backup. */
export interface BackupPruneEntry {
  /** Native backup volume reference. */ volumeId: string;
  /** Native decision; future values are preserved, not treated as deletions. */ mark: string;
  /** Native guest classification. */ type: string;
  /** Creation time in Unix seconds. */ createdAt: number;
  /** Owning guest if reported. */ vmid?: number | undefined;
  /** Complete native evidence. */ raw: Readonly<Record<string, unknown>>;
}

/** Explicit removal of native scheduled-job properties, without inventing digest support. */
export interface BackupJobWriteOptions extends ReadOptions {
  /** Native property names, e.g. all or pool when changing selection; id cannot be removed. */ delete?: readonly string[];
}
