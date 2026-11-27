import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
const upid =
  "UPID:pve01:00000001:00000001:65000000:cephcreatemon:pve01:sdk@pve:";
/** Captures native daemon operations without modifying quorum, guest storage or services. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns queued native data, using a valid task for explicit writes. */
      async request(options) {
        calls.push(options);
        return responses.shift() ?? upid;
      },
    },
  });
  return { client, calls, ceph: client.nodes.get("pve01").ceph };
}

test("native daemon handles are lazy and retain monitor quorum, manager state and standby MDS metadata", async () => {
  const { client, ceph, calls } = fixture([
    [
      {
        name: "pve01",
        host: "pve01",
        quorum: 1,
        addr: "v2:192.0.2.1:3300/0",
        rank: 0,
        future: true,
      },
    ],
    [{ name: "pve02", state: "standby", host: "pve02" }],
    [
      {
        name: "pve03",
        state: "up:standby",
        rank: -1,
        fs_name: null,
        standby_replay: 0,
      },
    ],
    [{ name: "pve01", quorum: 0 }],
  ]);
  try {
    const monitor = ceph.monitors.get("pve01");
    ceph.managers.get("pve02");
    ceph.metadataServers.get("pve03");
    assert.equal(calls.length, 0);
    const [mon] = await ceph.monitors.list();
    assert.equal(mon.quorum, true);
    assert.equal(mon.address, "v2:192.0.2.1:3300/0");
    assert.equal(mon.raw.future, true);
    assert.equal((await ceph.managers.list())[0].state, "standby");
    const [mds] = await ceph.metadataServers.list();
    assert.equal(mds.rank, -1);
    assert.equal(mds.filesystem, null);
    assert.equal(mds.standbyReplay, false);
    assert.equal((await monitor.status()).quorum, false);
    assert.equal(calls.length, 4);
    assert.ok(calls.every((call) => call.method === "GET"));
  } finally {
    await client.close();
  }
});

test("MON, MGR and MDS creation preserve actual paths, options and native task references", async () => {
  const { client, ceph, calls } = fixture();
  try {
    assert.equal(
      (
        await ceph.monitors.create({
          id: "pve02",
          addresses: ["192.0.2.2", "2001:db8::2"],
        })
      ).info.upid,
      upid,
    );
    await ceph.managers.create({ id: "pve02" });
    await ceph.metadataServers.create({ id: "pve03" });
    assert.deepEqual(
      calls.map((call) => call.path.slice(-2)),
      [
        ["mon", "pve02"],
        ["mgr", "pve02"],
        ["mds", "pve03"],
      ],
    );
    assert.deepEqual(calls[0].parameters, {
      "mon-address": "192.0.2.2,2001:db8::2",
    });
    assert.deepEqual(calls[1].parameters, {});
    assert.equal(calls.length, 3); // No additional SDK manager creation or implicit discovery.
  } finally {
    await client.close();
  }
});

test("daemon destruction requires explicit acknowledgement and never deletes another family", async () => {
  const { client, ceph, calls } = fixture();
  try {
    const monitor = ceph.monitors.get("pve02");
    await assert.rejects(monitor.delete({ destroy: false }), {
      code: "validation",
    });
    await assert.rejects(monitor.delete(), { code: "validation" });
    assert.equal(calls.length, 0);
    await monitor.delete({ destroy: true });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "DELETE");
    assert.deepEqual(calls[0].path, ["nodes", "pve01", "ceph", "mon", "pve02"]);
    assert.deepEqual(calls[0].parameters, {});
    await ceph.managers.get("pve02").delete({ destroy: true });
    await ceph.metadataServers.get("pve03").delete({ destroy: true });
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});

test("daemon lifecycle operations target an explicit service and never the default whole-cluster target", async () => {
  const { client, ceph, calls } = fixture();
  try {
    const manager = ceph.managers.get("pve01");
    await manager.start();
    await manager.stop();
    await manager.restart();
    assert.deepEqual(
      calls.map((call) => call.path.at(-1)),
      ["start", "stop", "restart"],
    );
    assert.ok(calls.every((call) => call.parameters.service === "mgr.pve01"));
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});

test("invalid daemon identities and scope-specific creation inputs fail before mutation", async () => {
  const { client, ceph, calls } = fixture();
  try {
    for (const id of ["../pve01", "pve_01", "pve.01", "-pve", 1, null]) {
      assert.throws(() => ceph.monitors.get(id), { code: "validation" });
    }
    for (const config of [
      null,
      {},
      { id: "pve02", addresses: [] },
      { id: "pve02", addresses: ["192.0.2.1,other"] },
      { id: "pve02", addresses: ["fe80::1%eth0"] },
    ]) {
      await assert.rejects(ceph.monitors.create(config), {
        code: "validation",
      });
    }
    await assert.rejects(
      ceph.managers.create({ id: "pve02", addresses: ["192.0.2.2"] }),
      { code: "validation" },
    );
    await assert.rejects(
      ceph.metadataServers.create({ id: "pve02", hotstandby: true }),
      { code: "validation" },
    );
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("daemon malformed tasks, cancellation and shutdown preserve shared transport semantics", async () => {
  const { client, ceph, calls } = fixture([{ sensitive: "remote" }]);
  try {
    await assert.rejects(ceph.monitors.create({ id: "pve02" }), {
      code: "response",
      outcomeUnknown: true,
    });
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(
      ceph.monitors
        .get("pve02")
        .delete({ destroy: true, signal: controller.signal }),
      { code: "cancelled" },
    );
    assert.equal(calls.length, 1);
    await client.close();
    await assert.rejects(ceph.managers.list(), { code: "closed" });
  } finally {
    await client.close();
  }
});
