import test from "node:test";
import assert from "node:assert/strict";
import {
  backupProgress,
  restoreProgress,
  storageUploadProgress,
  storageDownloadProgress,
} from "../dist/resources/backups/index.js";
import { parseTaskProgress } from "../dist/tasks/index.js";

/** Creates bounded native log evidence without simulating successful remote completion. */
function context(type, lines, state = "running", id = "103") {
  return {
    reference: { version: 1, node: "pve01", upid: "fixture" },
    status: { type, state, id },
    logs: lines.map((t, index) => ({ n: index + 1, t })),
  };
}

test("backup parser preserves native rendered units and per-guest percentage without aggregating", () => {
  const evidence = context("vzdump", [
    "INFO: Starting Backup of VM 103 (qemu)",
    "INFO:  25% (5.0 GiB of 20.0 GiB) in 5s, read: 1.0 GiB/s, write: 950.0 MiB/s",
  ]);
  assert.deepEqual(parseTaskProgress(evidence, backupProgress), {
    status: "running",
    percent: null,
    phase: "guest-backup",
    phasePercent: 25,
    source: "log",
    guestId: 103,
    nativeTransferred: "5.0 GiB",
    nativeTotal: "20.0 GiB",
    nativeReadRate: "1.0 GiB/s",
    nativeWriteRate: "950.0 MiB/s",
  });
  const result = backupProgress(
    context("vzdump", [evidence.logs[1].t], "running", ""),
  );
  assert.equal(result.guestId, undefined);
  assert.equal(result.transferredBytes, undefined); // Rounded units cannot establish exact bytes.
  assert.equal(backupProgress(context("qmclone", [evidence.logs[1].t])), null);
});

test("backup phase transitions clear transfer evidence and terminal failures never retain percentages", () => {
  const line =
    "INFO: 100% (20.0 GiB of 20.0 GiB) in 5s, read: 1.0 GiB/s, write: 950.0 MiB/s";
  for (const transition of [
    "INFO: Starting Backup of VM 104 (qemu)",
    "INFO: Finished Backup of VM 103 (00:00:05)",
    "INFO: Waiting for server to finish backup validation...",
  ]) {
    const progress = parseTaskProgress(
      context("vzdump", [line, transition]),
      backupProgress,
    );
    assert.equal(progress.phasePercent, undefined);
    assert.equal(progress.percent, null);
  }
  assert.equal(
    parseTaskProgress(context("vzdump", [line], "failed"), backupProgress)
      .source,
    "unknown",
  );
  assert.equal(
    backupProgress(context("vzdump", ["INFO: unrelated backup output"])),
    null,
  );
  assert.equal(
    parseTaskProgress(
      context("vzdump", [line.replace("100%", "101%")]),
      backupProgress,
    ).phasePercent,
    undefined,
  );
});

test("verified PBS restoration exposes exact read bytes and chunk-count image progress only", () => {
  const line =
    "progress 40% (read 1073741824 bytes, zeroes = 20% (214748364 bytes), duration 5 sec)";
  const progress = parseTaskProgress(
    context("qmrestore", [line]),
    restoreProgress,
  );
  assert.equal(progress.transferredBytes, 1073741824);
  assert.equal(progress.totalBytes, undefined);
  assert.equal(progress.phasePercent, 40);
  assert.equal(progress.percent, null);
  for (const transition of [
    "restore proxmox backup image: pbs-restore [sensitive arguments]",
    "restore image complete (bytes=1073741824, duration=5.00s, speed=204.80MB/s)",
  ]) {
    const reset = parseTaskProgress(
      context("qmrestore", [line, transition]),
      restoreProgress,
    );
    assert.equal(reset.phasePercent, undefined);
    assert.equal(reset.transferredBytes, undefined);
    assert.equal(JSON.stringify(reset).includes("sensitive"), false);
  }
  assert.equal(
    restoreProgress(
      context("qmrestore", [
        "progress 40% (read 99999999999999999999 bytes, zeroes = 0% (0 bytes), duration 1 sec)",
      ]),
    ).source,
    "unknown",
  );
  assert.equal(
    restoreProgress(
      context("qmrestore", ["VMA format without verified fixture"]),
    ),
    null,
  );
});

test("upload and download parser phases never invent cp, scp or wget percentages", () => {
  const upload = parseTaskProgress(
    context("imgcopy", [
      "starting file import from: /var/tmp/pveupload-fixture",
      "file size is: 1048576",
    ]),
    storageUploadProgress,
  );
  assert.equal(upload.totalBytes, 1048576);
  assert.equal(upload.percent, null);
  assert.equal(upload.phasePercent, undefined);
  assert.equal(
    parseTaskProgress(
      context("imgcopy", ["finished file import successfully"]),
      storageUploadProgress,
    ).percent,
    null,
  );
  for (const [line, phase] of [
    ["downloading https://example.invalid/x to /remote/x", "download-transfer"],
    ["calculating checksum...OK, checksum verified", "download-verification"],
    ["decompressing /remote/x to /remote/y", "download-decompression"],
  ]) {
    const progress = parseTaskProgress(
      context("download", [line]),
      storageDownloadProgress,
    );
    assert.equal(progress.phase, phase);
    assert.equal(progress.percent, null);
    assert.equal(JSON.stringify(progress).includes("example.invalid"), false);
  }
  assert.equal(
    storageDownloadProgress(
      context("download", ["100K .......... 50% 10M 1s"]),
    ),
    null,
  );
});

test("malformed transfer extensions are rejected rather than propagated to shared observers", () => {
  const evidence = context("vzdump", []);
  for (const extension of [
    { transferredBytes: -1 },
    { totalBytes: Number.MAX_SAFE_INTEGER + 1 },
    { nativeTransferred: "secret\ninvalid" },
    { nativeReadRate: "x".repeat(129) },
  ]) {
    const progress = parseTaskProgress(evidence, () => ({
      percent: 10,
      source: "log",
      ...extension,
    }));
    assert.equal(progress.source, "unknown");
    assert.equal(progress.percent, null);
  }
});
