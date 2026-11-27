import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
/** Captures Ceph contracts without connecting to a cluster or invoking native administration. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns queued source-shaped post-envelope data. */
      async request(options) {
        calls.push(options);
        return responses.shift() ?? null;
      },
    },
  });
  return { client, calls, ceph: client.nodes.get("pve01").ceph };
}

test("Ceph status is lazy and separates requesting node, distributed health and native metrics", async () => {
  const native = {
    fsid: "cluster-fsid",
    health: {
      status: "HEALTH_WARN",
      checks: {
        OSD_DOWN: {
          severity: "HEALTH_WARN",
          summary: { message: "one OSD down" },
          future: true,
        },
      },
    },
    quorum_names: ["pve01", "pve02"],
    mgrmap: { active_name: "pve01", standbys: [] },
    osdmap: { num_osds: 3, num_up_osds: 2, num_in_osds: 3 },
    pgmap: {
      bytes_total: 10000,
      bytes_used: 1000,
      bytes_avail: 9000,
      num_pgs: 64,
      num_pools: 2,
      pgs_by_state: [
        { state_name: "active+clean", count: 63 },
        { state_name: "active+degraded", count: 1 },
      ],
      read_op_per_sec: 1.5,
      write_op_per_sec: 2,
      read_bytes_sec: 1024,
      write_bytes_sec: 2048,
      recovering_bytes_per_sec: 512,
      recovering_objects_per_sec: 0.5,
      degraded_objects: 2,
      misplaced_objects: 1,
      unfound_objects: 0,
    },
    future: { preserved: true },
  };
  const { client, calls, ceph } = fixture([native]);
  try {
    assert.equal(calls.length, 0);
    const status = await ceph.status();
    assert.equal(status.node, "pve01");
    assert.equal(status.fsid, "cluster-fsid");
    assert.equal(status.health, "HEALTH_WARN");
    assert.equal(status.checks.OSD_DOWN.message, "one OSD down");
    assert.equal(status.checks.OSD_DOWN.raw.future, true);
    assert.deepEqual(status.capacity, {
      totalBytes: 10000,
      usedBytes: 1000,
      availableBytes: 9000,
    });
    assert.deepEqual(status.osds, { total: 3, up: 2, in: 3 });
    assert.equal(status.placementGroups.states[1].state, "active+degraded");
    assert.equal(status.metrics.recoveryBytesPerSecond, 512);
    assert.equal(status.metrics.readOperationsPerSecond, 1.5);
    assert.equal(status.metrics.unfoundObjects, 0);
    assert.equal(status.raw.future.preserved, true);
    assert.deepEqual(calls[0].path, ["nodes", "pve01", "ceph", "status"]);
  } finally {
    await client.close();
  }
});

test("missing health/capacity remains unknown and verified old nested OSD maps are accepted", async () => {
  const { client, ceph, calls } = fixture([
    {},
    { osdmap: { osdmap: { num_osds: 0 } } },
    { health: { status: "HEALTH_FUTURE" } },
  ]);
  try {
    const missing = await ceph.status();
    assert.equal(missing.health, undefined);
    assert.equal(missing.capacity, undefined);
    assert.equal(missing.metrics, undefined);
    const old = await ceph.status();
    assert.equal(old.osds.total, 0);
    assert.equal(old.osds.up, undefined);
    assert.equal((await ceph.status()).health, "HEALTH_FUTURE");
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});

test("native release, CRUSH and safety discovery do not install, restart or fabricate topology", async () => {
  const { client, calls, ceph } = fixture([
    [
      {
        release: "tentacle",
        version: "20.2",
        available: 1,
        "is-default": 0,
        unsupported: 0,
      },
    ],
    "# begin crush map",
    [{ name: "replicated_rule" }],
    { safe: 0, status: "OSD still contains data" },
  ]);
  try {
    assert.equal((await ceph.releases())[0].available, true);
    assert.equal(await ceph.crush(), "# begin crush map");
    assert.deepEqual(await ceph.rules(), ["replicated_rule"]);
    assert.equal((await ceph.safety("osd", 3, "destroy")).safe, false);
    assert.deepEqual(calls[3].parameters, {
      service: "osd",
      id: "3",
      action: "destroy",
    });
    assert.ok(calls.every((call) => call.method === "GET"));
    await assert.rejects(ceph.safety("osd", "3", "destroy"), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});

test("Ceph initialization is explicit and preserves native null semantics with Cephx enabled", async () => {
  const { client, calls, ceph } = fixture([null]);
  try {
    await ceph.initialize({
      publicNetwork: "192.0.2.0/24",
      clusterNetwork: "2001:db8::/64",
      size: 3,
      minSize: 2,
    });
    assert.deepEqual(calls[0].parameters, {
      network: "192.0.2.0/24",
      "cluster-network": "2001:db8::/64",
      size: 3,
      min_size: 2,
      disable_cephx: false,
    });
    assert.deepEqual(calls[0].path, ["nodes", "pve01", "ceph", "init"]);
    assert.equal(calls.length, 1);
    for (const config of [
      null,
      { clusterNetwork: "192.0.2.0/24" },
      { publicNetwork: "invalid" },
      { size: 1 },
      { size: 2, minSize: 3 },
      { size: 8, minSize: 2 },
      { disable_cephx: true },
    ]) {
      await assert.rejects(ceph.initialize(config), { code: "validation" });
    }
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});

test("malformed Ceph responses are sanitized and initialization uncertainty remains a write outcome", async () => {
  const { client, ceph } = fixture([
    { health: "secret" },
    { pgmap: { bytes_total: "secret" } },
    { quorum_names: [1] },
    { secret: "native" },
  ]);
  try {
    for (let index = 0; index < 3; index++) {
      await assert.rejects(
        ceph.status(),
        (error) =>
          error.code === "response" && !error.message.includes("secret"),
      );
    }
    await assert.rejects(ceph.initialize(), {
      code: "response",
      outcomeUnknown: true,
    });
  } finally {
    await client.close();
  }
});

test("Ceph reads obey cancellation/shutdown and never start implicit background observations", async () => {
  const { client, calls, ceph } = fixture();
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(ceph.status({ signal: controller.signal }), {
    code: "cancelled",
  });
  await client.close();
  await assert.rejects(ceph.status(), { code: "closed" });
  assert.equal(calls.length, 0);
});
