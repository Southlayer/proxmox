import type {
  TaskProgress,
  TaskProgressContext,
} from "../../tasks/monitor-types.js";
/** Native VZDump/QemuServer rendered backup transfer, not an overall multi-guest job percentage. */
const BACKUP_TRANSFER =
  /^INFO:\s+(\d+)% \(([\d.]+ (?:B|KiB|MiB|GiB|TiB|PiB)) of ([\d.]+ (?:B|KiB|MiB|GiB|TiB|PiB))\) in [^,]+, read: ([\d.]+ (?:B|KiB|MiB|GiB|TiB|PiB)\/s), write: ([\d.]+ (?:B|KiB|MiB|GiB|TiB|PiB)\/s)$/;
/** Exact verbose pbs-restore per-image progress from pinned proxmox-backup-qemu. */
const PBS_RESTORE =
  /^progress (\d+)% \(read (\d+) bytes, zeroes = \d+% \(\d+ bytes\), duration \d+ sec\)$/;
/** Pure phase result; unknown operation completion remains represented by percent:null. */
export type BackupProgressEvidence = Omit<TaskProgress, "status">;

/** Parses native QEMU backup transfer evidence without aggregating guest percentages or rounded byte fields.
 * @returns Per-guest phase evidence, or null when this page contains no verified information.
 */
export function backupProgress(
  context: TaskProgressContext,
): BackupProgressEvidence | null {
  if (context.status.type !== "vzdump") {
    return null;
  }
  for (let index = context.logs.length - 1; index >= 0; index--) {
    const text = context.logs[index]?.t ?? "";
    if (
      /^INFO: (?:Starting Backup of VM \d+ \((?:qemu|lxc)\)|Finished Backup of VM \d+ |Waiting for server to finish backup validation)/.test(
        text,
      )
    ) {
      return { percent: null, phase: "backup-coordination", source: "log" };
    }
    const match = BACKUP_TRANSFER.exec(text);
    if (!match) {
      continue;
    }
    const phasePercent = Number(match[1]);
    if (phasePercent > 100) {
      return { percent: null, phase: "guest-backup", source: "unknown" };
    }
    const result: BackupProgressEvidence = {
      percent: null,
      phase: "guest-backup",
      phasePercent,
      source: "log",
      nativeTransferred: match[2],
      nativeTotal: match[3],
      nativeReadRate: match[4],
      nativeWriteRate: match[5],
    };
    if (/^[1-9]\d{2,8}$/.test(context.status.id)) {
      result.guestId = Number(context.status.id);
    }
    return result;
  }
  return null;
}
/** Parses verified PBS per-image restoration; unsupported VMA/third-party formats remain unknown.
 * Native percent is chunk-count progress for one image, not a byte ratio or whole-VM restore.
 */
export function restoreProgress(
  context: TaskProgressContext,
): BackupProgressEvidence | null {
  if (context.status.type !== "qmrestore") {
    return null;
  }
  for (let index = context.logs.length - 1; index >= 0; index--) {
    const text = context.logs[index]?.t ?? "";
    if (
      /^restore proxmox backup image: /.test(text) ||
      /^restore image complete \(bytes=/.test(text)
    ) {
      return { percent: null, phase: "restore-image", source: "log" };
    }
    const match = PBS_RESTORE.exec(text);
    if (!match) {
      continue;
    }
    const bytes = Number(match[2]);
    const phasePercent = Number(match[1]);
    if (phasePercent > 100 || !Number.isSafeInteger(bytes)) {
      return { percent: null, phase: "restore-image", source: "unknown" };
    }
    return {
      percent: null,
      phase: "restore-image",
      phasePercent,
      transferredBytes: bytes,
      source: "log",
    };
  }
  return null;
}
/** Parses native upload worker phase/total bytes, never inventing cp/scp transfer percentages.
 * SDK-host upload bytes precede this task; the imgcopy worker handles remote import afterwards.
 */
export function storageUploadProgress(
  context: TaskProgressContext,
): BackupProgressEvidence | null {
  if (context.status.type !== "imgcopy") {
    return null;
  }
  for (let index = context.logs.length - 1; index >= 0; index--) {
    const text = context.logs[index]?.t ?? "";
    const size = /^file size is: (\d+)$/.exec(text);
    if (size) {
      const totalBytes = Number(size[1]);
      if (Number.isSafeInteger(totalBytes)) {
        return {
          percent: null,
          phase: "storage-import",
          totalBytes,
          source: "log",
        };
      }
    }
    if (
      /^starting file import from: /.test(text) ||
      /^finished file import successfully$/.test(text)
    ) {
      return { percent: null, phase: "storage-import", source: "log" };
    }
  }
  return null;
}
/** Recognizes verified native download/hash/decompression phases; external wget output is not guessed.
 * @returns No percentage or throughput until an independently verified native format supports it.
 */
export function storageDownloadProgress(
  context: TaskProgressContext,
): BackupProgressEvidence | null {
  if (context.status.type !== "download") {
    return null;
  }
  for (let index = context.logs.length - 1; index >= 0; index--) {
    const text = context.logs[index]?.t ?? "";
    if (/^decompressing .+ to .+$/.test(text)) {
      return { percent: null, phase: "download-decompression", source: "log" };
    }
    if (/^calculating checksum/.test(text)) {
      return { percent: null, phase: "download-verification", source: "log" };
    }
    if (
      /^downloading .+ to .+$/.test(text) ||
      /^download of '.+' to '.+' finished$/.test(text)
    ) {
      return { percent: null, phase: "download-transfer", source: "log" };
    }
  }
  return null;
}
