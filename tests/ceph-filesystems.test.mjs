import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
const upid =
  "UPID:pve01:00000001:00000001:65000000:cephfscreate:shared:sdk@pve:";
/** Captures CephFS contracts without creating/removing filesystems, pools or native storage. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Supplies source-shaped native mapping/task data. */
      async request(options) {
        calls.push(options);
        return responses.shift() ?? upid;
      },
    },
  });
  return {
    client,
    calls,
    filesystems: client.nodes.get("pve01").ceph.filesystems,
  };
}

test("CephFS lazy handles preserve native multiple data pool associations without inventing individual GET endpoints", async () => {
  const data = [
    {
      name: "shared",
      metadata_pool: "shared_metadata",
      metadata_pool_id: 1,
      data_pool: "shared_data",
      data_pools: ["shared_data", "shared_ec"],
      data_pool_ids: [2, 3],
      future: true,
    },
  ];
  const { client, calls, filesystems } = fixture([data, data]);
  try {
    const filesystem = filesystems.get("shared");
    assert.equal(calls.length, 0);
    const [info] = await filesystems.list();
    assert.deepEqual(info.dataPools, ["shared_data", "shared_ec"]);
    assert.deepEqual(info.dataPoolIds, [2, 3]);
    assert.equal(info.raw.future, true);
    assert.equal((await filesystem.info()).metadataPool, "shared_metadata");
    assert.ok(
      calls.every((call) => call.path.at(-1) === "fs" && call.method === "GET"),
    );
  } finally {
    await client.close();
  }
});

test("explicit CephFS creation preserves native backing pool semantics and disables storage registration", async () => {
  const { client, calls, filesystems } = fixture();
  try {
    assert.equal(
      (await filesystems.create({ name: "shared", pgNum: 128 })).info.upid,
      upid,
    );
    assert.deepEqual(calls[0].path, ["nodes", "pve01", "ceph", "fs", "shared"]);
    assert.deepEqual(calls[0].parameters, {
      pg_num: 128,
      "add-storage": false,
    });
    assert.equal(calls.length, 1); // Native work owns the pool creation; no separate SDK pool/MDS writes.
  } finally {
    await client.close();
  }
});

test("CephFS destruction retains pools/storage unless each cleanup is explicitly selected", async () => {
  const { client, calls, filesystems } = fixture();
  try {
    const filesystem = filesystems.get("shared");
    await assert.rejects(filesystem.delete({}), { code: "validation" });
    await filesystem.delete({ destroy: true });
    await filesystem.delete({
      destroy: true,
      removePools: true,
      removeStorageDefinitions: true,
    });
    assert.deepEqual(calls[0].parameters, {
      "remove-pools": false,
      "remove-storages": false,
    });
    assert.deepEqual(calls[1].parameters, {
      "remove-pools": true,
      "remove-storages": true,
    });
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});

test("CephFS validation, malformed responses and local cancellation preserve explicit mutation boundaries", async () => {
  const { client, calls, filesystems } = fixture([
    { sensitive: "native" },
    [
      {
        name: "shared",
        metadata_pool: "meta",
        data_pool: "data",
        data_pool_ids: ["2"],
      },
    ],
  ]);
  try {
    for (const config of [
      null,
      {},
      { name: "../shared" },
      { name: "shared", pgNum: 7 },
      { name: "shared", pgNum: 32769 },
      { name: "shared", metadataPool: "existing" },
      { name: "shared", "add-storage": true },
    ]) {
      await assert.rejects(filesystems.create(config), { code: "validation" });
    }
    assert.equal(calls.length, 0);
    await assert.rejects(filesystems.create({ name: "shared" }), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(filesystems.list(), { code: "response" });
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(
      filesystems
        .get("shared")
        .delete({ destroy: true, signal: controller.signal }),
      { code: "cancelled" },
    );
    await client.close();
    await assert.rejects(filesystems.list(), { code: "closed" });
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});
