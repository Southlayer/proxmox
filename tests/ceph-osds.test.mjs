import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth, ProxmoxPermissionError } from "../dist/index.js";
const upid = "UPID:pve01:00000001:00000001:65000000:cephcreateosd:sda:sdk@pve:";
/** Captures OSD operations without opening, initializing, wiping or destroying remote devices. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Supplies queued source-shaped native data or a deliberate transport error. */
      async request(options) {
        calls.push(options);
        const value = responses.shift();
        if (value instanceof Error) {
          throw value;
        }
        return value === undefined ? upid : value;
      },
    },
  });
  return { client, calls, osds: client.nodes.get("pve01").ceph.osds };
}

/** Source-shaped CRUSH buckets and OSD capacity/latency evidence. */
function nativeTree() {
  return {
    flags: "noout",
    root: {
      leaf: 0,
      children: [
        {
          id: -1,
          name: "default",
          type: "root",
          children: [
            {
              id: -2,
              name: "pve01",
              type: "host",
              children: [
                {
                  id: 3,
                  name: "osd.3",
                  type: "osd",
                  host: "pve01",
                  status: "up",
                  in: 1,
                  crush_weight: 0.9,
                  reweight: 1,
                  device_class: "ssd",
                  total_space: 10000,
                  bytes_used: 2000,
                  percent_used: 20,
                  commit_latency_ms: 0.1,
                  apply_latency_ms: 0.2,
                  pgs: 4,
                  blfsdev: "/dev/sda",
                  dbdev: "/dev/nvme0n1",
                  future: true,
                },
              ],
            },
          ],
        },
      ],
    },
  };
}

test("OSD handles are inert and tree discovery preserves native topology, units and weights", async () => {
  const { client, calls, osds } = fixture([nativeTree(), nativeTree()]);
  try {
    const osd = osds.get(3);
    assert.equal(calls.length, 0);
    const tree = await osds.tree();
    assert.equal(tree.flags, "noout");
    assert.equal(tree.root.children[0].name, "default");
    assert.equal(tree.osds[0].totalBytes, 10000);
    assert.equal(tree.osds[0].percentUsed, 20);
    assert.equal(tree.osds[0].commitLatencyMs, 0.1);
    assert.equal(tree.osds[0].reweight, 1);
    assert.equal(tree.osds[0].raw.future, true);
    assert.equal(tree.osds[0].in, true);
    assert.equal((await osd.status()).host, "pve01");
    assert.equal(calls.length, 2);
    assert.deepEqual(calls[0].path, ["nodes", "pve01", "ceph", "osd"]);
  } finally {
    await client.close();
  }
});

test("explicit BlueStore creation validates binary GiB fractions and does not invent an OSD ID", async () => {
  const { client, calls, osds } = fixture();
  try {
    const task = await osds.create({
      destroy: true,
      device: "/dev/sda",
      dbDevice: "/dev/nvme0n1",
      dbSizeGiB: 1.25,
      walDevice: "/dev/nvme1n1",
      walSizeGiB: 0.5,
      encrypted: true,
      deviceClass: "ssd",
    });
    assert.equal(task.info.upid, upid);
    assert.deepEqual(calls[0].parameters, {
      dev: "/dev/sda",
      db_dev: "/dev/nvme0n1",
      db_dev_size: 1.25,
      wal_dev: "/dev/nvme1n1",
      wal_dev_size: 0.5,
      encrypted: true,
      "crush-device-class": "ssd",
    });
    await osds.create({
      destroy: true,
      device: "/dev/disk/by-id/nvme-fixture",
      osdsPerDevice: 2,
    });
    assert.equal(calls[1].parameters["osds-per-device"], 2);
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});

test("OSD in/out, scrub and service tasks preserve synchronous versus UPID contracts", async () => {
  const { client, calls, osds } = fixture([null, null, null, upid, upid, upid]);
  try {
    const osd = osds.get(3);
    assert.equal(await osd.markOut(), undefined);
    assert.equal(await osd.markIn(), undefined);
    assert.equal(await osd.scrub({ deep: true }), undefined);
    assert.equal((await osd.start()).info.upid, upid);
    await osd.stop();
    await osd.restart();
    assert.deepEqual(
      calls.slice(0, 3).map((call) => call.path.at(-1)),
      ["out", "in", "scrub"],
    );
    assert.deepEqual(calls[2].parameters, { deep: true });
    assert.ok(
      calls.slice(3).every((call) => call.parameters.service === "osd.3"),
    );
    assert.equal(calls.length, 6); // No automatic flags, safety bypass or extra lifecycle action.
  } finally {
    await client.close();
  }
});

test("OSD removal requires acknowledgement and device cleanup is separately opt-in", async () => {
  const { client, calls, osds } = fixture([
    { safe: 0, status: "objects remain" },
    upid,
    upid,
  ]);
  try {
    const osd = osds.get(3);
    assert.equal((await osd.safeToDestroy()).safe, false);
    assert.deepEqual(calls[0].parameters, {
      service: "osd",
      id: "3",
      action: "destroy",
    });
    await assert.rejects(osd.delete({ cleanup: true }), { code: "validation" });
    await osd.delete({ destroy: true });
    await osd.delete({ destroy: true, cleanup: true });
    assert.deepEqual(calls[1].parameters, { cleanup: false });
    assert.deepEqual(calls[2].parameters, { cleanup: true });
    assert.equal(calls[1].method, "DELETE");
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});

test("OSD metadata/LVM information preserves bytes, numeric booleans and remote paths without reading locally", async () => {
  const { client, calls, osds } = fixture([
    {
      osd: {
        id: 3,
        hostname: "pve01",
        mem_usage: 0,
        encrypted: 1,
        version: "native",
      },
      devices: [
        {
          device: "block",
          dev_node: "/dev/sda",
          physical_device: "/dev/sda",
          size: 10000,
          support_discard: 0,
          type: "ssd",
        },
      ],
    },
    {
      lv_name: "osd-block",
      lv_path: "/dev/ceph/block",
      lv_uuid: "uuid",
      vg_name: "ceph",
      lv_size: 10000,
      creation_time: "2026-11-27 01:00:00",
    },
  ]);
  try {
    const osd = osds.get(3);
    const metadata = await osd.metadata();
    assert.equal(metadata.memoryBytes, 0);
    assert.equal(metadata.encrypted, true);
    assert.equal(metadata.devices[0].supportsDiscard, false);
    assert.equal(metadata.devices[0].sizeBytes, 10000);
    const lv = await osd.lvInfo("db");
    assert.equal(lv.sizeBytes, 10000);
    assert.equal(lv.path, "/dev/ceph/block");
    assert.deepEqual(calls[1].parameters, { type: "db" });
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});

test("OSD JavaScript validation rejects destructive ambiguity, device injection and nonfinite numeric options", async () => {
  const { client, calls, osds } = fixture();
  try {
    for (const id of ["3", -1, 1.5, NaN, null]) {
      assert.throws(() => osds.get(id), { code: "validation" });
    }
    for (const changes of [
      { destroy: undefined },
      { destroy: false },
      { device: "/dev/../etc/passwd" },
      { device: "/dev/sda;rm" },
      { device: "/dev//sda" },
      { dbDevice: "/dev/sda" },
      { dbSizeGiB: 1 },
      { dbDevice: "/dev/nvme0n1", dbSizeGiB: 0.5 },
      { walDevice: "/dev/nvme0n1", walSizeGiB: 0.25 },
      { walDevice: "/dev/nvme0n1", walSizeGiB: Infinity },
      { dbDevice: "/dev/nvme0n1", dbSizeGiB: "1" },
      { osdsPerDevice: 0 },
      { osdsPerDevice: 2, dbDevice: "/dev/nvme0n1" },
      { deviceClass: "ssd,property=bad" },
    ]) {
      await assert.rejects(
        osds.create({ destroy: true, device: "/dev/sda", ...changes }),
        { code: "validation" },
      );
    }
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("OSD topology traversal rejects cyclic, oversized, duplicate and malformed leaves safely", async () => {
  const cycle = { children: [] };
  cycle.children.push(cycle);
  const tree = nativeTree();
  const osd = tree.root.children[0].children[0].children[0];
  const { client, osds } = fixture([
    { root: cycle },
    { root: { children: Array.from({ length: 10001 }, () => ({})) } },
    { root: { children: [osd, { ...osd }] } },
    { root: { children: [{ ...osd, id: "3" }] } },
  ]);
  try {
    for (let index = 0; index < 4; index++) {
      await assert.rejects(osds.tree(), { code: "response" });
    }
  } finally {
    await client.close();
  }
});

test("OSD errors preserve permissions, unknown writes, cancellation and client shutdown", async () => {
  const { client, calls, osds } = fixture([
    new ProxmoxPermissionError(403),
    { sensitive: "native" },
    123,
  ]);
  try {
    await assert.rejects(osds.create({ destroy: true, device: "/dev/sda" }), {
      code: "permission",
      outcomeUnknown: false,
    });
    await assert.rejects(osds.create({ destroy: true, device: "/dev/sda" }), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(osds.get(3).markOut(), {
      code: "response",
      outcomeUnknown: true,
    });
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(osds.list({ signal: controller.signal }), {
      code: "cancelled",
    });
    assert.equal(calls.length, 3);
    await client.close();
    await assert.rejects(osds.list(), { code: "closed" });
  } finally {
    await client.close();
  }
});

test("typed topology buckets validate optional identity and native leaf fields without inventing root values", async () => {
  const { client, osds } = fixture([
    nativeTree(),
    { root: { id: "secret", children: [] } },
    { root: { leaf: 2, children: [] } },
  ]);
  try {
    const tree = await osds.tree();
    assert.equal(tree.root.id, undefined);
    assert.equal(tree.root.children[0].id, -1);
    assert.equal(tree.root.children[0].type, "root");
    assert.equal(tree.root.leaf, 0);
    await assert.rejects(osds.tree(), { code: "response" });
    await assert.rejects(osds.tree(), { code: "response" });
  } finally {
    await client.close();
  }
});
