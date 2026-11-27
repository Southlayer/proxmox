import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
const upid =
  "UPID:pve01:00000001:00000001:65000000:cephcreatepool:vm-nvme:sdk@pve:";
/** Captures pool contracts without changing replication, allocating storage or deleting data. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns queued native evidence or a task for explicit mutations. */
      async request(options) {
        calls.push(options);
        return responses.shift() ?? upid;
      },
    },
  });
  return { client, calls, pools: client.nodes.get("pve01").ceph.pools };
}
/** Verified native list response for replica guards. */
function currentPool(type = "replicated") {
  return [
    {
      pool: 1,
      pool_name: "vm-nvme",
      type,
      size: 3,
      min_size: 2,
      pg_num: 128,
      crush_rule: 0,
    },
  ];
}

test("pool handles are lazy and list/status contracts preserve distinct identity fields and native optional formats", async () => {
  const { client, calls, pools } = fixture([
    [
      {
        ...currentPool()[0],
        pg_num_min: null,
        target_size: null,
        bytes_used: 1024,
        percent_used: 0.012,
        crush_rule_name: "replicated_rule",
      },
    ],
    {
      id: 1,
      name: "vm-nvme",
      size: 3,
      min_size: 2,
      crush_rule: "0",
      target_size: "1073741824",
      statistics: { bytes_used: 1024 },
      future: true,
    },
  ]);
  try {
    const pool = pools.get("vm-nvme");
    assert.equal(calls.length, 0);
    const [entry] = await pools.list();
    assert.equal(entry.id, 1);
    assert.equal(entry.pgNumMin, undefined);
    assert.equal(entry.usedBytes, 1024);
    assert.equal(entry.usedRatio, 0.012);
    assert.equal(entry.percentUsed, 1.2);
    const status = await pool.status({ verbose: true });
    assert.equal(status.crushRule, 0);
    assert.equal(status.targetBytes, 1073741824);
    assert.equal(status.raw.crush_rule, "0");
    assert.equal(status.raw.future, true);
    assert.deepEqual(calls[1].path, [
      "nodes",
      "pve01",
      "ceph",
      "pool",
      "vm-nvme",
      "status",
    ]);
    assert.deepEqual(calls[1].parameters, { verbose: true });
  } finally {
    await client.close();
  }
});

test("replicated and native EC pool creation disable implicit Proxmox storage registration", async () => {
  const { client, calls, pools } = fixture();
  try {
    await pools.create({
      name: "vm-nvme",
      size: 3,
      minSize: 2,
      pgNum: 128,
      pgNumMin: 32,
      crushRule: "replicated_rule",
      application: "rbd",
      pgAutoscaleMode: "on",
      targetSize: "1T",
      targetSizeRatio: 0.25,
    });
    assert.deepEqual(calls[0].parameters, {
      name: "vm-nvme",
      size: 3,
      min_size: 2,
      pg_num: 128,
      pg_num_min: 32,
      crush_rule: "replicated_rule",
      application: "rbd",
      pg_autoscale_mode: "on",
      target_size: "1T",
      target_size_ratio: 0.25,
      add_storages: false,
    });
    await pools.create({
      name: "ec-vm",
      size: 3,
      minSize: 2,
      erasureCoding: {
        dataChunks: 4,
        codingChunks: 2,
        failureDomain: "host",
        deviceClass: "ssd",
        profile: "reviewed-profile",
      },
    });
    assert.equal(
      calls[1].parameters["erasure-coding"],
      "k=4,m=2,failure-domain=host,device-class=ssd,profile=reviewed-profile",
    );
    assert.equal(calls[1].parameters.add_storages, false);
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});

test("pool replica reductions require explicit opt-in and size changes always carry an explicit minimum", async () => {
  const { client, calls, pools } = fixture([
    currentPool(),
    currentPool(),
    upid,
    currentPool(),
    upid,
  ]);
  try {
    const pool = pools.get("vm-nvme");
    await assert.rejects(pool.update({ size: 2, minSize: 1 }), {
      code: "validation",
    });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "GET");
    await pool.update(
      { size: 2, minSize: 1 },
      { allowReplicationReduction: true },
    );
    assert.deepEqual(calls[2].parameters, { size: 2, min_size: 1 });
    await pool.update({ size: 4, minSize: 3 });
    assert.deepEqual(calls[4].parameters, { size: 4, min_size: 3 });
    await assert.rejects(pool.update({ size: 4 }), { code: "validation" });
    assert.equal(calls.length, 5);
  } finally {
    await client.close();
  }
});

test("type-sensitive pool updates reject native ignored EC options while ordinary PG updates avoid discovery", async () => {
  const { client, calls, pools } = fixture([
    currentPool("erasure"),
    currentPool("erasure"),
    upid,
    upid,
  ]);
  try {
    const pool = pools.get("vm-nvme");
    await assert.rejects(pool.update({ crushRule: "other-rule" }), {
      code: "unsupported",
    });
    await pool.update({ minSize: 1 }, { allowReplicationReduction: true });
    assert.deepEqual(calls[2].parameters, { min_size: 1 });
    await pool.update({ pgAutoscaleMode: "warn" });
    assert.equal(calls[3].method, "PUT");
    assert.equal(calls.length, 4);
  } finally {
    await client.close();
  }
});

test("pool destruction never implicitly removes storage definitions or native EC profiles", async () => {
  const { client, calls, pools } = fixture();
  try {
    const pool = pools.get("vm-nvme");
    await assert.rejects(pool.delete({ destroy: false }), {
      code: "validation",
    });
    await pool.delete({ destroy: true });
    assert.deepEqual(calls[0].parameters, {
      force: false,
      remove_storages: false,
      remove_ecprofile: false,
    });
    await pool.delete({
      destroy: true,
      force: true,
      removeErasureProfile: true,
    });
    assert.deepEqual(calls[1].parameters, {
      force: true,
      remove_storages: false,
      remove_ecprofile: true,
    });
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});

test("pool validation rejects unsafe names, incompatible replication, EC injection and speculative options", async () => {
  const { client, calls, pools } = fixture();
  try {
    for (const name of [
      "../pool",
      "pool/name",
      "pool:name",
      "pool,property=bad",
      "..",
      1,
      null,
    ]) {
      assert.throws(() => pools.get(name), { code: "validation" });
    }
    for (const config of [
      null,
      {},
      { name: "pool", size: 2 },
      { name: "pool", size: 2, minSize: 3 },
      { name: "pool", size: 8, minSize: 2 },
      { name: "pool", pgNum: 0 },
      { name: "pool", targetSize: "1GiB" },
      { name: "pool", targetSizeRatio: NaN },
      { name: "pool", erasureCoding: { dataChunks: 1, codingChunks: 1 } },
      {
        name: "pool",
        erasureCoding: {
          dataChunks: 2,
          codingChunks: 1,
          profile: "profile,k=100",
        },
      },
      { name: "pool", quota: 100 },
      { name: "pool", add_storages: true },
    ]) {
      await assert.rejects(pools.create(config), { code: "validation" });
    }
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("pool malformed responses, local cancellation and shutdown never silently retry writes", async () => {
  const { client, calls, pools } = fixture([
    { sensitive: "remote" },
    "not-a-task",
    { id: 1, name: "vm-nvme", crush_rule: "invalid" },
  ]);
  try {
    await assert.rejects(pools.create({ name: "vm-nvme" }), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(pools.get("vm-nvme").delete({ destroy: true }), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(pools.get("vm-nvme").status(), { code: "response" });
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(
      pools.create({ name: "vm-nvme" }, { signal: controller.signal }),
      { code: "cancelled" },
    );
    await client.close();
    await assert.rejects(pools.list(), { code: "closed" });
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});

test("native stale minimum snapshot cannot silently reset an unchanged requested min_size", async () => {
  const { client, calls, pools } = fixture([currentPool()]);
  try {
    await assert.rejects(pools.get("vm-nvme").update({ size: 4, minSize: 2 }), {
      code: "unsupported",
    });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "GET");
  } finally {
    await client.close();
  }
});
