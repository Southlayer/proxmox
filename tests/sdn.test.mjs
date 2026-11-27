import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
import {
  parseNetwork,
  addressInNetwork,
  addressInteger,
} from "../dist/shared/network.js";

/** Captures native calls without accessing external networks or applying real changes. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns queued native, post-envelope responses. */
      async request(options) {
        calls.push(options);
        const result = responses.shift();
        return result === undefined ? null : result;
      },
    },
  });
  return { client, sdn: client.sdn, calls };
}
test("SDN collections and nested handles are lazy and validate native identifiers", async () => {
  const { client, sdn, calls } = fixture();
  try {
    sdn.zones.get("private");
    sdn.controllers.get("evpn01");
    sdn.ipams.get("pve");
    sdn.vnets.get("v002711").subnets.get("private-fd42:abcd::-64");
    sdn.vnets.get("v002711").addresses;
    assert.equal(calls.length, 0);
    for (const id of ["a", "too-long-id", "a/b", "../a", 3, null, "a,b"]) {
      assert.throws(() => sdn.vnets.get(id), { code: "validation" });
    }
  } finally {
    await client.close();
  }
});
test("all five zone types serialize verified native fields without implicit apply", async () => {
  const { client, sdn, calls } = fixture();
  try {
    for (const config of [
      { id: "simple", type: "simple", dhcp: "dnsmasq", "dedicated-vrf": true },
      { id: "vlan01", type: "vlan", bridge: "vmbr0" },
      { id: "qinq01", type: "qinq", bridge: "vmbr0", tag: 4094 },
      {
        id: "vxlan01",
        type: "vxlan",
        peers: ["192.0.2.1", "2001:db8::1"],
        nodes: ["pve01"],
        mtu: 1450,
      },
      {
        id: "evpn01",
        type: "evpn",
        controller: "ctrl01",
        "vrf-vxlan": 10000,
        exitnodes: ["pve01"],
        "advertise-subnets": false,
      },
    ]) {
      await sdn.zones.create(config);
    }
    assert.equal(calls.length, 5);
    assert.equal(calls[3].parameters.peers, "192.0.2.1,2001:db8::1");
    assert.equal(calls[3].parameters.nodes, "pve01");
    assert.equal(calls[4].parameters["advertise-subnets"], false);
    assert.ok(
      calls.every(
        (call) => call.method === "POST" && call.path.at(-1) === "zones",
      ),
    );
  } finally {
    await client.close();
  }
});
test("zone validation rejects incompatible properties, injection and invalid required values", async () => {
  const { client, sdn, calls } = fixture();
  try {
    for (const config of [
      null,
      { id: "xx", type: "simple", peers: ["192.0.2.1"] },
      { id: "xx", type: "vlan" },
      { id: "xx", type: "qinq", bridge: "vmbr0", tag: 4095 },
      { id: "xx", type: "vxlan", peers: ["1.2.3.999"] },
      { id: "xx", type: "vxlan", peers: [] },
      { id: "xx", type: "evpn", controller: "x,y=z", "vrf-vxlan": 1 },
      { id: "xx", type: "simple", mtu: "1450" },
    ]) {
      await assert.rejects(sdn.zones.create(config), { code: "validation" });
    }
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});
test("zone views, digest guards, field removal and synchronous deletion preserve contracts", async () => {
  const { client, sdn, calls } = fixture([
    [{ zone: "private", type: "simple", extra: 1 }],
    { zone: "private", digest: "a".repeat(40), pending: { mtu: 1400 } },
  ]);
  try {
    assert.equal((await sdn.zones.list({ pending: true }))[0].raw.extra, 1);
    assert.equal(
      (await sdn.zones.get("private").config({ running: true })).digest,
      "a".repeat(40),
    );
    await sdn.zones
      .get("private")
      .update(
        { type: "simple", mtu: undefined },
        { digest: "a".repeat(40), delete: "dnszone" },
      );
    assert.equal(calls[2].parameters.type, undefined);
    assert.equal(calls[2].parameters.digest, "a".repeat(40));
    await sdn.zones.get("private").delete();
    assert.equal(calls[3].method, "DELETE");
    await assert.rejects(sdn.zones.list({ running: true, pending: true }), {
      code: "validation",
    });
    await assert.rejects(
      sdn.zones
        .get("private")
        .update({ type: "simple", mtu: 1400 }, { delete: "mtu" }),
      { code: "validation" },
    );
  } finally {
    await client.close();
  }
});
test("BGP and EVPN controllers validate ASN and compatible peer/node settings", async () => {
  const { client, sdn, calls } = fixture();
  try {
    await sdn.controllers.create({
      id: "bgp01",
      type: "bgp",
      asn: 64512,
      node: "pve01",
      peers: ["192.0.2.2"],
      ebgp: true,
    });
    await sdn.controllers.create({
      id: "evpn01",
      type: "evpn",
      asn: 4294967295,
      peers: ["2001:db8::2"],
      nodes: ["pve01"],
    });
    assert.equal(calls[0].parameters.controller, "bgp01");
    assert.equal(calls[1].parameters.peers, "2001:db8::2");
    await assert.rejects(
      sdn.controllers.create({
        id: "bad01",
        type: "bgp",
        asn: 4294967296,
        peers: ["192.0.2.2"],
        node: "pve01",
      }),
      { code: "validation" },
    );
    await assert.rejects(
      sdn.controllers.create({ id: "bad01", type: "evpn", asn: 1, ebgp: true }),
      { code: "validation" },
    );
  } finally {
    await client.close();
  }
});
test("VNet tags use zone-specific VLAN/VNI ranges with no apply", async () => {
  const { client, sdn, calls } = fixture([
    { type: "vxlan", zone: "private" },
    null,
    { type: "vlan", zone: "uplink" },
  ]);
  try {
    await sdn.vnets.create({
      id: "v002711",
      zone: "private",
      tag: 10001,
      alias: "production",
    });
    assert.deepEqual(calls[1].parameters, {
      vnet: "v002711",
      type: "vnet",
      zone: "private",
      tag: 10001,
      alias: "production",
    });
    await assert.rejects(
      sdn.vnets.create({ id: "vlan01", zone: "uplink", tag: 10001 }),
      { code: "validation" },
    );
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});
test("IPv4/IPv6 subnet serialization includes repeated DHCP range compounds", async () => {
  const { client, sdn, calls } = fixture();
  try {
    await sdn.vnets.get("vnet01").subnets.create({
      cidr: "203.0.113.0/24",
      gateway: "203.0.113.1",
      snat: false,
      dhcpRanges: [
        { start: "203.0.113.2", end: "203.0.113.10" },
        { start: "203.0.113.20", end: "203.0.113.30" },
      ],
    });
    await sdn.vnets.get("vnet01").subnets.create({
      cidr: "2001:db8::/64",
      gateway: "2001:db8::1",
      "dhcp-dns-server": "2001:4860:4860::8888",
    });
    assert.equal(calls[0].parameters.type, "subnet");
    assert.equal(calls[0].parameters.subnet, "203.0.113.0/24");
    assert.equal(calls[0].parameters["dhcp-range"].length, 2);
    assert.equal(calls[0].parameters.snat, false);
    assert.equal(calls[1].parameters.gateway, "2001:db8::1");
  } finally {
    await client.close();
  }
});
test("subnets reject invalid CIDRs, families, gateways and overlapping DHCP ranges", async () => {
  const { client, sdn, calls } = fixture();
  try {
    for (const config of [
      { cidr: "10.0.0.1/24" },
      { cidr: "10.0.0.0/33" },
      { cidr: "fd42::/129" },
      { cidr: "fd42::/64", gateway: "10.0.0.1" },
      { cidr: "10.0.0.0/24", gateway: "10.1.0.1" },
      { cidr: "fd42::/64", "dhcp-dns-server": "1.1.1.1" },
      {
        cidr: "10.0.0.0/24",
        dhcpRanges: [
          { start: "10.0.0.2", end: "10.0.0.10" },
          { start: "10.0.0.10", end: "10.0.0.11" },
        ],
      },
    ]) {
      await assert.rejects(sdn.vnets.get("vnet01").subnets.create(config), {
        code: "validation",
      });
    }
    assert.equal(calls.length, 0);
    await sdn.vnets
      .get("vnet01")
      .subnets.create({ cidr: "203.0.113.1/32", gateway: "203.0.113.2" });
  } finally {
    await client.close();
  }
});
test("IP comparisons handle compressed IPv6, embedded IPv4, boundaries and /0", () => {
  assert.equal(
    addressInteger("::ffff:192.0.2.1"),
    addressInteger("::ffff:c000:201"),
  );
  assert.ok(addressInNetwork("2001:db8::ffff", parseNetwork("2001:db8::/64")));
  assert.ok(!addressInNetwork("2001:db9::1", parseNetwork("2001:db8::/64")));
  assert.ok(addressInNetwork("255.255.255.255", parseNetwork("0.0.0.0/0")));
  assert.ok(!addressInNetwork("::1", parseNetwork("0.0.0.0/0")));
});

test("subnet handles use native stored IDs rather than creation-only CIDR syntax", async () => {
  const id = "private-2001:db8::-64";
  const { client, sdn, calls } = fixture([
    { subnet: id, cidr: "2001:db8::/64", digest: "a".repeat(40) },
  ]);
  try {
    assert.throws(() => sdn.vnets.get("vnet01").subnets.get("2001:db8::/64"), {
      code: "validation",
    });
    const subnet = sdn.vnets.get("vnet01").subnets.get(id);
    assert.equal((await subnet.config()).id, id);
    await subnet.update(
      { cidr: "2001:db8::/64", gateway: "2001:db8::1" },
      { digest: "a".repeat(40) },
    );
    assert.equal(calls[1].path.at(-1), id);
    assert.equal(calls[1].parameters.digest, "a".repeat(40));
  } finally {
    await client.close();
  }
});
test("IPAM configuration, native status and IP/MAC assignment remain explicit", async () => {
  const { client, sdn, calls } = fixture([
    null,
    [
      {
        ip: "2001:db8::2",
        subnet: "2001:db8::/64",
        zone: "private",
        vnet: "vnet01",
        mac: "02:00:00:00:00:01",
        vmid: 103,
      },
    ],
  ]);
  try {
    await sdn.ipams.create({ id: "pve", type: "pve" });
    assert.equal((await sdn.ipams.get("pve").allocations())[0].vmid, 103);
    await sdn.vnets
      .get("vnet01")
      .addresses.assign({ ip: "2001:db8::2", mac: "02:00:00:00:00:01" });
    await sdn.vnets
      .get("vnet01")
      .addresses.release({ ip: "2001:db8::2", mac: "02:00:00:00:00:01" });
    assert.equal(calls[2].path.at(-1), "ips");
    assert.equal(calls[3].method, "DELETE");
    await assert.rejects(sdn.ipams.get("external").allocations(), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});
test("backend URLs/tokens and MAC/IP injection produce safe validation failures", async () => {
  const { client, sdn, calls } = fixture();
  try {
    await assert.rejects(
      sdn.ipams.create({
        id: "netbox",
        type: "netbox",
        url: "https://user:secret@example.invalid",
        token: "sensitive-token",
      }),
      (error) => {
        assert.equal(error.code, "validation");
        assert.ok(!JSON.stringify(error).includes("sensitive"));
        return true;
      },
    );
    await assert.rejects(
      sdn.vnets
        .get("vnet01")
        .addresses.assign({ ip: "10.0.0.2", mac: "02:00:00:00:00:01,tag=2" }),
      { code: "validation" },
    );
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});
test("SDN pending is sequential, apply uses native UPID and rollback is explicit", async () => {
  const upid =
    "UPID:pve01:00000001:00000002:00000003:reloadnetworkall::root@pam:";
  const { client, sdn, calls } = fixture([[], [], [], upid, null]);
  try {
    assert.deepEqual(await sdn.pending(), {
      zones: [],
      vnets: [],
      controllers: [],
    });
    assert.ok(calls.every((call) => call.parameters.pending));
    assert.equal((await sdn.apply()).toJSON().upid, upid);
    assert.equal(calls[3].method, "PUT");
    await sdn.revertPending();
    assert.equal(calls[4].path.at(-1), "rollback");
    await client.close();
    await assert.rejects(sdn.apply(), { code: "closed" });
  } finally {
    await client.close();
  }
});
test("malformed SDN write responses preserve unknown remote outcomes", async () => {
  const { client, sdn } = fixture([{}, "not-a-UPID"]);
  try {
    await assert.rejects(sdn.zones.create({ id: "private", type: "simple" }), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(sdn.apply(), {
      code: "response",
      outcomeUnknown: true,
    });
  } finally {
    await client.close();
  }
});

test("Simple static routes require dedicated VRF and validate native route compounds", async () => {
  const { client, sdn, calls } = fixture();
  try {
    await sdn.zones.create({
      id: "private",
      type: "simple",
      "dedicated-vrf": true,
      route: [
        { prefix: "0.0.0.0/0", via: "192.0.2.1", distance: 10 },
        { prefix: "::/0", via: "fe80::1", iface: "vmbr0" },
      ],
    });
    assert.deepEqual(calls[0].parameters.route, [
      "prefix=0.0.0.0/0,via=192.0.2.1,distance=10",
      "prefix=::/0,via=fe80::1,iface=vmbr0",
    ]);
    await assert.rejects(
      sdn.zones.create({
        id: "bad01",
        type: "simple",
        route: [{ prefix: "0.0.0.0/0", via: "192.0.2.1" }],
      }),
      { code: "validation" },
    );
    await assert.rejects(
      sdn.zones.create({
        id: "bad01",
        type: "simple",
        "dedicated-vrf": true,
        route: [{ prefix: "::/0", via: "fe80::1" }],
      }),
      { code: "validation" },
    );
  } finally {
    await client.close();
  }
});

test("native controller, backend and VNet read/update/delete contracts remain independent", async () => {
  const { client, sdn, calls } = fixture([
    [{ controller: "ctrl01", type: "evpn", asn: 64512 }],
    { controller: "ctrl01", type: "evpn", digest: "a".repeat(40) },
    null,
    null,
    [{ ipam: "netbox", type: "netbox" }],
    { ipam: "netbox", type: "netbox" },
    null,
    null,
    [{ vnet: "vnet01", type: "vnet", zone: "private" }],
    { vnet: "vnet01", zone: "private" },
    null,
    null,
    [{ zone: "private", status: "available" }],
  ]);
  try {
    assert.equal((await sdn.controllers.list())[0].type, "evpn");
    assert.equal(
      (await sdn.controllers.get("ctrl01").config()).digest,
      "a".repeat(40),
    );
    await sdn.controllers
      .get("ctrl01")
      .update(
        { type: "evpn", asn: 64512, peers: ["192.0.2.1"] },
        { digest: "a".repeat(40) },
      );
    await sdn.controllers.get("ctrl01").delete();
    assert.equal((await sdn.ipams.list())[0].id, "netbox");
    await sdn.ipams.get("netbox").config();
    await sdn.ipams.get("netbox").update(
      {
        type: "netbox",
        url: "https://netbox.example.invalid/api",
        token: "fixture-token",
      },
      { digest: "a".repeat(40) },
    );
    await sdn.ipams.get("netbox").delete();
    assert.equal((await sdn.vnets.list())[0].raw.zone, "private");
    await sdn.vnets.get("vnet01").config();
    await sdn.vnets
      .get("vnet01")
      .update(
        { alias: "new name", vlanaware: false },
        { digest: "a".repeat(40) },
      );
    await sdn.vnets.get("vnet01").delete();
    assert.equal((await sdn.status("pve01"))[0].status, "available");
    assert.equal(calls[2].parameters.type, undefined);
    assert.equal(calls[6].parameters.token, "fixture-token");
    assert.equal(calls[10].parameters.vlanaware, false);
    assert.deepEqual(calls[12].path, ["nodes", "pve01", "sdn", "zones"]);
  } finally {
    await client.close();
  }
});
test("SDN validates cancellation, shutdown and digest controls before mutation", async () => {
  const { client, sdn, calls } = fixture();
  try {
    await assert.rejects(
      sdn.zones.create(
        { id: "private", type: "simple" },
        { signal: AbortSignal.abort() },
      ),
      { code: "cancelled" },
    );
    await assert.rejects(
      sdn.zones
        .get("private")
        .update({ type: "simple", mtu: 1450 }, { digest: "sensitive-invalid" }),
      { code: "validation" },
    );
    await client.close();
    await assert.rejects(
      sdn.vnets.get("vnet01").subnets.create({ cidr: "10.0.0.0/24" }),
      { code: "closed" },
    );
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("native allocation address errors are remote response failures and invalid VMIDs never dispatch", async () => {
  const { client, sdn, calls } = fixture([
    [
      {
        ip: "999.0.0.1",
        subnet: "10.0.0.0/24",
        zone: "private",
        vnet: "vnet01",
      },
    ],
  ]);
  try {
    await assert.rejects(sdn.ipams.get("pve").allocations(), {
      code: "response",
    });
    const addresses = sdn.vnets.get("vnet01").addresses;
    await assert.rejects(
      addresses.update({
        ip: "192.0.2.1",
        mac: "02:00:00:00:00:01",
        vmid: 0,
      }),
      { code: "validation" },
    );
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});
