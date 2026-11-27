import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
const upid = "UPID:pve01:00000001:00000001:65000000:imgdel:103:sdk@pve:";
/** Captures native storage requests without mounting or deleting real data. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns queued native post-envelope data. */
      async request(options) {
        calls.push(options);
        return responses.shift() ?? null;
      },
    },
  });
  return {
    client,
    calls,
    storage: client.nodes.get("pve01").storage.get("local"),
  };
}

test("node storage and content handles are lazy and preserve native bytes and missing capacity", async () => {
  const { client, calls, storage } = fixture([
    [
      {
        storage: "local",
        type: "dir",
        content: "iso,backup",
        enabled: 1,
        active: 0,
        shared: 0,
        total: 1000,
        used: 100,
        avail: 900,
      },
    ],
    { type: "dir", content: "iso,backup", enabled: 1 },
  ]);
  try {
    storage.content.get(
      "local:backup/vzdump-qemu-103-2026_11_27-01_00_00.vma.zst",
    );
    assert.equal(calls.length, 0);
    const [entry] = await client.nodes.get("pve01").storage.list({
      content: ["backup"],
      enabled: true,
      target: "pve02",
      format: false,
    });
    assert.equal(entry.totalBytes, 1000);
    assert.equal(entry.availableBytes, 900);
    assert.equal(entry.active, false);
    assert.deepEqual(entry.content, ["iso", "backup"]);
    assert.deepEqual(calls[0].parameters, {
      enabled: true,
      target: "pve02",
      format: false,
      content: "backup",
    });
    const status = await storage.status();
    assert.equal(status.id, "local");
    assert.equal(status.totalBytes, undefined);
    assert.equal(status.active, undefined);
    await assert.rejects(client.nodes.get("pve01").storage.list(null), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});

test("content discovery retains backup metadata and approximate sizes without claiming integrity", async () => {
  const data = {
    volid: "local:backup/vm/103/2026-11-27T00:00:00Z",
    format: "pbs-vm",
    vmid: 103,
    ctime: 1795737600,
    "approximate-size": 300,
    protected: 1,
    notes: "first line",
    verification: { state: "ok" },
    future: true,
  };
  const { client, storage, calls } = fixture([[data]]);
  try {
    const [volume] = await storage.content.list({
      content: "backup",
      vmid: 103,
    });
    assert.equal(volume.sizeBytes, undefined);
    assert.equal(volume.approximateSizeBytes, 300);
    assert.equal(volume.protected, true);
    assert.deepEqual(volume.raw.verification, { state: "ok" });
    assert.deepEqual(calls[0].parameters, { content: "backup", vmid: 103 });
    assert.equal(volume.volumeId, data.volid);
  } finally {
    await client.close();
  }
});

test("allocation returns a synchronous volume ID and does not duplicate VM disk attachment", async () => {
  const { client, storage, calls } = fixture(["local:103/vm-103-disk-0.qcow2"]);
  try {
    assert.equal(
      await storage.content.allocate({
        vmid: 103,
        filename: "vm-103-disk-0.qcow2",
        size: "2G",
        format: "qcow2",
      }),
      "local:103/vm-103-disk-0.qcow2",
    );
    assert.equal(calls.length, 1);
    assert.deepEqual(calls[0].path, [
      "nodes",
      "pve01",
      "storage",
      "local",
      "content",
    ]);
    for (const config of [
      { vmid: 103, filename: "../bad", size: "2G" },
      { vmid: 103, filename: "disk.raw", size: "-1G" },
      { vmid: 103, filename: "disk.raw", size: "2GB" },
      { filename: "disk.raw", size: "1G" },
    ]) {
      await assert.rejects(storage.content.allocate(config), {
        code: "validation",
      });
    }
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});

test("qualified volume handles reject traversal and cross-storage ownership while preserving PBS paths", async () => {
  const { client, storage, calls } = fixture();
  try {
    const id = "local:backup/vm/103/2026-11-27T00:00:00Z";
    assert.equal(storage.content.get(id).id, id);
    for (const invalid of [
      "other:103/disk.raw",
      "local:../secret",
      "local:a/../../x",
      "local:a/%2e%2e/x",
      "local:/etc/passwd",
      "local:a\\b",
      "https://evil.invalid",
      "local:a?secret",
      "local:a\u0000",
      undefined,
    ]) {
      assert.throws(() => storage.content.get(invalid), { code: "validation" });
    }
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("volume attributes and explicit destructive deletion retain native null versus task results", async () => {
  const { client, storage, calls } = fixture([
    { path: "/remote/disk", size: 200, used: 100, format: "raw", protected: 0 },
    null,
    upid,
    null,
  ]);
  try {
    const volume = storage.content.get("local:103/vm-103-disk-0.raw");
    assert.equal((await volume.info()).protected, false);
    await volume.update({ protected: false, notes: "updated" });
    assert.equal((await volume.delete({ destroy: true })).info.upid, upid);
    assert.equal(await volume.delete({ destroy: true, delay: 2 }), null);
    assert.deepEqual(calls[2].parameters, {});
    assert.deepEqual(calls[3].parameters, { delay: 2 });
    assert.equal(calls[3].path.at(-1), volume.id);
    for (const options of [
      undefined,
      {},
      { destroy: false },
      { destroy: true, delay: 0 },
      { destroy: true, delay: 31 },
    ]) {
      await assert.rejects(volume.delete(options), { code: "validation" });
    }
    assert.equal(calls.length, 4);
  } finally {
    await client.close();
  }
});

test("storage cancellation and shutdown use existing transport lifecycle without extra requests", async () => {
  const { client, storage, calls } = fixture();
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(storage.content.list({ signal: controller.signal }), {
    code: "cancelled",
  });
  assert.equal(calls.length, 0);
  await client.close();
  await assert.rejects(storage.status(), { code: "closed" });
});

test("malformed volume mutation acknowledgements retain unknown outcome", async () => {
  const { client, storage } = fixture([
    "other:103/disk.raw",
    { password: "secret" },
    123,
  ]);
  try {
    await assert.rejects(
      storage.content.allocate({ vmid: 103, filename: "disk.raw", size: "1G" }),
      { code: "response", outcomeUnknown: true },
    );
    const volume = storage.content.get("local:103/disk.raw");
    await assert.rejects(volume.update({ protected: true }), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(volume.delete({ destroy: true }), {
      code: "response",
      outcomeUnknown: true,
    });
  } finally {
    await client.close();
  }
});
