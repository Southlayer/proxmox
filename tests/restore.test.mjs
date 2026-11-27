import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
const upid = "UPID:pve01:00000001:00000001:65000000:qmrestore:205:sdk@pve:";
/** Captures restoration without accessing backup storage, allocating disks or overwriting guests. */
function fixture(responses = [upid]) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns queued native post-envelope data. */
      async request(options) {
        calls.push(options);
        return responses.shift();
      },
    },
  });
  return { client, calls, qemu: client.nodes.get("pve01").qemu };
}

test("restore returns the native task and explicitly prevents start and overwrite by default", async () => {
  const { client, calls, qemu } = fixture();
  try {
    const task = await qemu.restore({
      vmid: 205,
      archive: "backup:backup/vm/103/2026-11-27T00:00:00Z",
      storage: "local-lvm",
      unique: true,
      bandwidthKiB: 0,
    });
    assert.equal(task.info.upid, upid);
    assert.deepEqual(calls[0].path, ["nodes", "pve01", "qemu"]);
    assert.deepEqual(calls[0].parameters, {
      vmid: 205,
      archive: "backup:backup/vm/103/2026-11-27T00:00:00Z",
      storage: "local-lvm",
      unique: true,
      bwlimit: 0,
      force: false,
      start: false,
      "live-restore": false,
    });
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});

test("overwrite remains an explicit native decision and does not trigger unrelated operations", async () => {
  const { client, calls, qemu } = fixture();
  try {
    await qemu.restore({
      vmid: 205,
      archive: "backup:backup/vzdump-qemu-103.vma.zst",
      overwrite: true,
      pool: "production",
    });
    assert.equal(calls[0].parameters.force, true);
    assert.equal(calls[0].parameters.overwrite, undefined);
    assert.equal(calls[0].parameters.pool, "production");
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});

test("invalid restore targets, paths, force injection and live start settings are rejected before submission", async () => {
  const { client, calls, qemu } = fixture();
  try {
    for (const config of [
      null,
      {},
      { vmid: "205", archive: "backup:backup/vm/103/date" },
      { vmid: 205, archive: "/etc/secret" },
      { vmid: 205, archive: "-" },
      { vmid: 205, archive: "backup:../secret" },
      { vmid: 205, archive: "backup:103/disk.raw" },
      { vmid: 205, archive: "backup:backup/vm/103/date", force: true },
      { vmid: 205, archive: "backup:backup/vm/103/date", start: true },
      { vmid: 205, archive: "backup:backup/vm/103/date", "live-restore": true },
    ]) {
      await assert.rejects(
        qemu.restore(config),
        (error) =>
          error.code === "validation" && !error.message.includes("secret"),
      );
    }
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("restore malformed responses, abort and client shutdown preserve unknown outcome and local controls", async () => {
  const { client, calls, qemu } = fixture([{ ticket: "secret" }]);
  try {
    const config = { vmid: 205, archive: "backup:backup/vm/103/date" };
    await assert.rejects(qemu.restore(config), {
      code: "response",
      outcomeUnknown: true,
    });
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(qemu.restore(config, { signal: controller.signal }), {
      code: "cancelled",
    });
    assert.equal(calls.length, 1);
    await client.close();
    await assert.rejects(qemu.restore(config), { code: "closed" });
  } finally {
    await client.close();
  }
});
