import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

/** Captures host networking requests without touching a real interface. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns native post-transport data/envelopes on demand. */
      async request(options) {
        calls.push(options);
        return responses.length ? responses.shift() : null;
      },
    },
  });
  return { client, network: client.nodes.get("pve01").network, calls };
}
test("host networking is lazy and preserves typed discovery/pending metadata", async () => {
  const { client, network, calls } = fixture([
    [{ iface: "vmbr0", type: "bridge", active: 0, mtu: 1500, future: 1 }],
    { data: [{ iface: "vmbr0", type: "bridge" }], changes: "native diff" },
    { type: "bridge", method: "static", address: "192.0.2.10" },
  ]);
  try {
    network.get("vmbr0");
    assert.equal(calls.length, 0);
    const list = await network.list();
    assert.equal(list[0].active, false);
    assert.equal(list[0].raw.future, 1);
    assert.equal((await network.pending()).changes, "native diff");
    assert.equal(calls[1].responseEnvelope, true);
    assert.equal((await network.get("vmbr0").config()).iface, undefined);
  } finally {
    await client.close();
  }
});
test("host Linux bridge, bond, VLAN and OVS mutations never implicitly apply", async () => {
  const { client, network, calls } = fixture();
  try {
    await network.create({
      iface: "vmbr1",
      type: "bridge",
      cidr: "192.0.2.10/24",
      cidr6: "2001:db8::10/64",
      bridge_ports: ["eno1"],
      bridge_vlan_aware: true,
      bridge_vids: "2 4 100-200",
      mtu: 1500,
      autostart: false,
    });
    await network.create({
      iface: "bond0",
      type: "bond",
      slaves: ["eno2", "eno3"],
      bond_mode: "802.3ad",
    });
    await network.create({
      iface: "vlan10",
      type: "vlan",
      "vlan-id": 10,
      "vlan-raw-device": "bond0",
    });
    await network.create({
      iface: "ovsbr0",
      type: "OVSBridge",
      ovs_ports: ["eno4"],
    });
    await network
      .get("vmbr1")
      .update({ type: "bridge", bridge_ports: [] }, { delete: ["gateway"] });
    assert.equal(calls[0].parameters.cidr, "192.0.2.10/24");
    assert.equal(calls[0].parameters.autostart, false);
    assert.equal(calls[1].parameters.slaves, "eno2 eno3");
    assert.equal(calls[4].parameters.bridge_ports, "");
    assert.equal(calls[4].parameters.delete, "gateway");
    assert.equal(calls.length, 5);
    assert.ok(
      calls.every((call) => call.method === "POST" || call.path.length === 4),
    );
  } finally {
    await client.close();
  }
});
test("host networking rejects invalid JavaScript inputs, addresses and unsafe options", async () => {
  const { client, network, calls } = fixture();
  try {
    for (const iface of [
      null,
      "../vmbr0",
      "vmbr0,tag=1",
      "too-long-interface-name",
    ]) {
      assert.throws(() => network.get(iface), { code: "validation" });
    }
    for (const config of [
      null,
      { iface: "vmbr1" },
      { iface: "vmbr1", type: "bridge", cidr: "::1/64" },
      { iface: "vmbr1", type: "bridge", cidr6: "2001:db8::1/129" },
      { iface: "vmbr1", type: "bridge", gateway: "999.1.1.1" },
      {
        iface: "vmbr1",
        type: "bridge",
        bridge_ports: ["eno1\npost-up dangerous"],
      },
      { iface: "vmbr1", type: "bridge", mtu: 1279 },
      { iface: "vmbr1", type: "bridge", comments: "${command}" },
      { iface: "ovsbr0", type: "OVSBridge", ovs_options: "a\nb" },
      { iface: "vmbr1", type: "bridge", bridge_vids: "4095" },
    ]) {
      await assert.rejects(network.create(config), { code: "validation" });
    }
    await assert.rejects(
      network
        .get("vmbr1")
        .update(
          { type: "bridge", gateway: "192.0.2.1" },
          { delete: ["gateway"] },
        ),
      { code: "validation" },
    );
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});
test("explicit host apply returns UPID, revert/delete remain synchronous and shutdown prevents dispatch", async () => {
  const upid = "UPID:pve01:00000001:00000002:00000003:reloadnetwork::root@pam:";
  const { client, network, calls } = fixture([upid, null, null]);
  try {
    assert.equal((await network.apply()).toJSON().upid, upid);
    await network.revertPending();
    await network.get("vmbr1").delete();
    assert.deepEqual(
      calls.map((call) => call.method),
      ["PUT", "DELETE", "DELETE"],
    );
    await client.close();
    await assert.rejects(network.apply(), { code: "closed" });
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});
test("host mutation malformed responses retain unknown outcome and cancellation prevents I/O", async () => {
  const { client, network, calls } = fixture([{}]);
  try {
    await assert.rejects(network.create({ iface: "vmbr1", type: "bridge" }), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(
      network.create(
        { iface: "vmbr1", type: "bridge" },
        { signal: AbortSignal.abort() },
      ),
      { code: "cancelled", outcomeUnknown: false },
    );
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});
