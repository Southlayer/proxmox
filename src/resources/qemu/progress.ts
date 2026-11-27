import type {
  TaskProgress,
  TaskProgressContext,
} from "../../tasks/monitor-types.js";

/** Exact bounded percentage grammar emitted by QemuImage.pm and BlockJob.pm in the pinned schema. */
const DISK_TRANSFER =
  /^(?:(?:drive-|mirror-)?(?:scsi|sata|ide|virtio)\d+: )?transferred [\d.]+ (?:B|KiB|MiB|GiB|TiB|PiB) of [\d.]+ (?:B|KiB|MiB|GiB|TiB|PiB) \((\d+(?:\.\d+)?)%\)(?: in .*)?$/;
/** Parser result carries phase evidence without confusing per-volume transfer with overall completion. */
export type QemuProgressEvidence = Omit<TaskProgress, "status">;

/**
 * Reads a bounded page of source-verified disk transfer messages, newest first.
 * The native percentage is per transfer, never the whole multi-disk operation.
 * @returns null without reliable evidence; otherwise phasePercent with overall percent null.
 */
function diskTransferProgress(
  context: TaskProgressContext,
): QemuProgressEvidence | null {
  for (let index = context.logs.length - 1; index >= 0; index--) {
    const text = context.logs[index]?.t;
    if (text === undefined) {
      continue;
    }
    if (
      /^create (?:full|linked) clone of drive /.test(text) ||
      /^copying volume '/.test(text) ||
      /^importing drive '/.test(text)
    ) {
      return { percent: null, phase: "disk-copy", source: "log" };
    }
    const match = DISK_TRANSFER.exec(text);
    if (!match) {
      continue;
    }
    const percent = Number(match[1]);
    if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
      return null;
    }
    return {
      percent: null,
      phase: "disk-copy",
      phasePercent: percent,
      source: "log",
    };
  }
  return null;
}
/**
 * Parses full-clone disk-copy evidence for qmclone tasks, including linked templates with no progress.
 * Does not aggregate disk percentages, infer disk count, or equate a completed copy with clone success.
 * @param context - One bounded native log page and current task status.
 * @returns Transfer-phase evidence or null; use with task.watch/wait({parser: qemuCloneProgress}).
 */
export function qemuCloneProgress(
  context: TaskProgressContext,
): QemuProgressEvidence | null {
  if (context.status.type !== "qmclone") {
    return null;
  }
  return diskTransferProgress(context);
}
/**
 * Parses qmmove storage-copy phase logs; cleanup/storage switch remain outside the percentage.
 * @returns Overall percent null and reliable phasePercent, or null when no transfer evidence exists.
 */
export function qemuDiskMoveProgress(
  context: TaskProgressContext,
): QemuProgressEvidence | null {
  if (context.status.type !== "qmmove") {
    return null;
  }
  return diskTransferProgress(context);
}
/**
 * Parses import-from copy messages from qmconfig/qmcreate workers.
 * A worker may import several volumes; transfer percentage is never total operation progress.
 */
export function qemuDiskImportProgress(
  context: TaskProgressContext,
): QemuProgressEvidence | null {
  if (!["qmconfig", "qmcreate"].includes(context.status.type)) {
    return null;
  }
  return diskTransferProgress(context);
}
/**
 * Identifies verified live migration memory-transfer evidence without inventing a percentage.
 * QemuMigrate.pm transferred VM-state can exceed RAM due to retransmitted dirty pages;
 * rendered totals are rounded. No ratio, ETA or exact byte counter is inferred.
 */
export function qemuMigrationProgress(
  context: TaskProgressContext,
): QemuProgressEvidence | null {
  if (context.status.type !== "qmigrate") {
    return null;
  }
  for (let index = context.logs.length - 1; index >= 0; index--) {
    const text = context.logs[index]?.t ?? "";
    if (
      /(?:^| )starting (?:storage migration|online\/live migration)/.test(
        text,
      ) ||
      /(?:^| )migration completed,/.test(text)
    ) {
      return { percent: null, phase: "migration-transition", source: "log" };
    }
    if (
      /^(?:\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2} )?migration (?:active|device), transferred [\d.]+ (?:B|KiB|MiB|GiB|TiB) of [\d.]+ (?:B|KiB|MiB|GiB|TiB) VM-state, /.test(
        text,
      )
    ) {
      return { percent: null, phase: "memory-transfer", source: "log" };
    }
  }
  return diskTransferProgress(context);
}
