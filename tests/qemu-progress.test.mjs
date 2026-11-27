import test from "node:test";
import assert from "node:assert/strict";
import { parseUPID, parseTaskProgress } from "../dist/index.js";
import {
  qemuCloneProgress,
  qemuDiskMoveProgress,
  qemuDiskImportProgress,
  qemuMigrationProgress,
} from "../dist/resources/qemu/index.js";

/** Builds bounded sanitized source-derived log evidence; these are not captured live integration logs. */
function evidence(type, lines, state = "running") {
  const upid = `UPID:pve01:00000001:00000001:65000000:${type}:100:sdk@pve:`;
  return {
    reference: { version: 1, upid, node: "pve01" },
    status: { ...parseUPID(upid), state, status: "running", warnings: false },
    logs: lines.map((t, index) => ({ n: index + 1, t })),
  };
}

test("QEMU copy parsers preserve source percentages only as transfer-phase evidence", () => {
  for (const [type, parser] of [
    ["qmclone", qemuCloneProgress],
    ["qmmove", qemuDiskMoveProgress],
    ["qmconfig", qemuDiskImportProgress],
    ["qmcreate", qemuDiskImportProgress],
  ]) {
    const result = parseTaskProgress(
      evidence(type, [
        "transferred 10.0 GiB of 40.0 GiB (25.00%)",
        "drive-scsi0: transferred 20.0 GiB of 40.0 GiB (50.00%) in 2s",
      ]),
      parser,
    );
    assert.equal(result.percent, null);
    assert.equal(result.phasePercent, 50);
    assert.equal(result.phase, "disk-copy");
    assert.equal(result.source, "log");
  }
});
test("copy logs never infer aggregate progress, success, byte precision or phase counts", () => {
  const context = evidence("qmclone", [
    "transferred 40.0 GiB of 40.0 GiB (100.00%)",
    "transferred 0 B of 80.0 GiB (0.00%)",
  ]);
  assert.equal(parseTaskProgress(context, qemuCloneProgress).phasePercent, 0);
  assert.equal(parseTaskProgress(context, qemuCloneProgress).percent, null);
  assert.equal(
    parseTaskProgress(
      evidence(
        "qmclone",
        ["transferred 40.0 GiB of 40.0 GiB (100.00%)"],
        "failed",
      ),
      qemuCloneProgress,
    ).percent,
    null,
  );
  for (const line of [
    "progress 90%",
    "transferred unknown of unknown (50%)",
    "transferred 1 B of 1 B (101%)",
  ]) {
    assert.equal(
      parseTaskProgress(evidence("qmclone", [line]), qemuCloneProgress).source,
      "unknown",
    );
  }
  assert.equal(
    qemuCloneProgress(evidence("vzdump", ["transferred 1 B of 2 B (50%)"])),
    null,
  );
});
test("live migration dirty RAM retransmission cannot supply a trustworthy percent or ETA", () => {
  const context = evidence("qmigrate", [
    "2026-11-27 10:00:00 migration active, transferred 12.0 GiB of 8.0 GiB VM-state, 1.0 GiB/s, VM dirties lots of memory: 2.0 GiB/s",
  ]);
  const result = parseTaskProgress(context, qemuMigrationProgress);
  assert.equal(result.percent, null);
  assert.equal(result.phase, "memory-transfer");
  assert.equal(result.phasePercent, undefined);
  assert.equal(result.estimatedRemainingMs, undefined);
  assert.equal(
    qemuMigrationProgress(
      evidence("qmigrate", [
        "migration completed, transferred 8.0 GiB VM-state",
      ]),
    ).percent,
    null,
  );
});
test("progress boundary rejects invalid phase percentages from extension parsers", () => {
  const context = evidence("qmclone", []);
  for (const value of [-1, 101, NaN, "50"]) {
    assert.equal(
      parseTaskProgress(context, () => ({
        percent: null,
        phase: "disk-copy",
        phasePercent: value,
        source: "log",
      })).source,
      "unknown",
    );
  }
});
