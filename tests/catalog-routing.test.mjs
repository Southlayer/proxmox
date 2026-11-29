import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
test("catalog templates require native flags and routing preserves native entry paths", async () => {
  const calls = [];
  let value = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures contracts without contacting infrastructure. */ async request(
        request,
      ) {
        calls.push(request);
        return value;
      },
    },
  });
  const templates = client.templates;
  assert.equal(calls.length, 0);
  value = [
    { id: "qemu/9000", type: "qemu", node: "pve01", vmid: 9000, template: 1 },
    {
      id: "qemu/100",
      type: "qemu",
      node: "pve01",
      vmid: 100,
      name: "template-in-name",
    },
  ];
  assert.equal((await templates.list()).length, 1);
  value = null;
  await client.sdn.prefixLists.createPrefixList("public", [
    { action: "permit", prefix: "192.0.2.0/24", le: 32 },
  ]);
  assert.ok(calls.at(-1).parameters.entries[0].includes("prefix=192.0.2.0/24"));
  await client.sdn.routeMaps.createEntry("outbound", 10, {
    action: "permit",
    match: ["key=ip-address-prefix-list,value=public"],
  });
  assert.deepEqual(calls.at(-1).path, [
    "cluster",
    "sdn",
    "route-maps",
    "entries",
  ]);
  await client.sdn.routeMaps.configureEntry("outbound", 10, { action: "deny" });
  assert.deepEqual(calls.at(-1).path, [
    "cluster",
    "sdn",
    "route-maps",
    "entries",
    "outbound",
    "entry",
    "10",
  ]);
  await client.close();
});

test("catalog image discovery retains volume identity, rejects invalid filters and never transfers implicitly", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Returns only verified native storage content fields. */
      async request(request) {
        calls.push(request);
        return [
          {
            volid: "local:iso/test.iso",
            size: 100,
            format: "iso",
            content: "iso",
          },
        ];
      },
    },
  });
  try {
    const images = await client.images.list({
      node: "pve01",
      storage: "local",
      content: "iso",
    });
    assert.equal(images[0].storage, "local");
    assert.equal(images[0].volume.volumeId, "local:iso/test.iso");
    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "GET");
    await assert.rejects(
      client.images.list({ node: "pve01", content: "invented" }),
      { code: "validation" },
    );
    await assert.rejects(client.templates.find("qemu", 1000000000), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});

test("routing validates native views, removals, reserved names and synchronous acknowledgements", async () => {
  const calls = [];
  let response = null;
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures writes without applying SDN or retrying. */
      async request(request) {
        calls.push(request);
        return response;
      },
    },
  });
  try {
    await client.sdn.routeMaps.configureEntry("outbound", 0, {
      delete: ["match", "call"],
    });
    assert.deepEqual(calls.at(-1).parameters.delete, ["match", "call"]);
    assert.throws(
      () =>
        client.sdn.routeMaps.configureEntry("outbound", 0, {
          call: "other",
          delete: ["call"],
        }),
      { code: "validation" },
    );
    assert.throws(
      () => client.sdn.prefixLists.createPrefixList("only_default"),
      { code: "validation" },
    );
    assert.throws(
      () =>
        client.sdn.prefixLists.createPrefixList("public", [
          { action: "permit", prefix: "192.0.2.0/24", le: 128 },
        ]),
      { code: "validation" },
    );
    await assert.rejects(client.sdn.routeMaps.list({ pending: true }), {
      code: "validation",
    });
    assert.throws(
      () =>
        client.sdn.routeMaps.deleteEntry("outbound", 1, {
          digest: "a".repeat(40),
        }),
      { code: "validation" },
    );
    response = { secret: "must-not-escape" };
    await assert.rejects(
      client.sdn.routeMaps.createEntry("outbound", 1, { action: "permit" }),
      (error) => {
        assert.equal(error.code, "response");
        assert.ok(!JSON.stringify(error).includes("must-not-escape"));
        return true;
      },
    );
    assert.equal(calls.length, 2);
    response = [{ id: "public", digest: "a".repeat(40) }];
    assert.equal(
      (await client.sdn.prefixLists.list({ verbose: true }))[0].digest,
      "a".repeat(40),
    );
    assert.equal(calls.at(-1).parameters.verbose, true);
    await assert.rejects(client.sdn.routeMaps.list({ verbose: true }), {
      code: "validation",
    });
    response = [];
    await client.sdn.routeMaps.info("outbound", { pending: true });
    assert.equal(calls.at(-1).parameters.pending, true);
    response = { action: "permit", order: 1 };
    assert.equal(
      (await client.sdn.routeMaps.entryInfo("outbound", 1)).order,
      1,
    );
  } finally {
    await client.close();
  }
});

test("prefix entry edits preserve sequence paths and explicit partial deletions", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Provides native null acknowledgements and explicit entry observations. */
      async request(request) {
        calls.push(request);
        if (request.method === "GET") {
          return { action: "permit", prefix: "::/0", seq: 10 };
        }
        return null;
      },
    },
  });
  try {
    const entries = client.sdn.prefixLists.prefixEntries("public");
    assert.equal(calls.length, 0);
    await entries.create({ action: "permit", prefix: "::/0", seq: 10 });
    assert.deepEqual(calls.at(-1).path, [
      "cluster",
      "sdn",
      "prefix-lists",
      "public",
      "entries",
    ]);
    await entries.configure(10, { delete: ["le"] }, { digest: "a".repeat(40) });
    assert.equal(calls.at(-1).path.at(-1), "10");
    assert.deepEqual(calls.at(-1).parameters.delete, ["le"]);
    assert.equal((await entries.info(10)).prefix, "::/0");
    await entries.delete(10);
    assert.equal(calls.at(-1).method, "DELETE");
    assert.throws(
      () =>
        entries.create(
          { action: "permit", prefix: "::/0" },
          { digest: "a".repeat(40) },
        ),
      { code: "validation" },
    );
    assert.throws(() => entries.configure(0, { action: "deny" }), {
      code: "validation",
    });
    assert.throws(() => entries.configure(10, { le: 128, delete: ["le"] }), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});

test("routing rejects malformed JavaScript options and collections with typed validation errors", async () => {
  let requests = 0;
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Invalid local input must never reach the native transport. */
      async request() {
        requests += 1;
        return null;
      },
    },
  });
  try {
    await assert.rejects(client.sdn.routeMaps.list(null), {
      code: "validation",
    });
    assert.throws(
      () => client.sdn.prefixLists.createPrefixList("public", [], null),
      { code: "validation" },
    );
    assert.throws(
      () => client.sdn.prefixLists.configurePrefixList("public", {}),
      { code: "validation" },
    );
    assert.throws(
      () => client.sdn.prefixLists.prefixEntries("public").delete(1, null),
      { code: "validation" },
    );
    assert.equal(requests, 0);
  } finally {
    await client.close();
  }
});

test("native BGP and EVPN controllers bind route policies and Fabric underlays explicitly", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Records pending native controller definitions without applying routes. */
      async request(request) {
        calls.push(request);
        return null;
      },
    },
  });
  try {
    await client.sdn.controllers.create({
      id: "bgp01",
      type: "bgp",
      asn: 65001,
      node: "pve01",
      peers: ["192.0.2.1"],
      "route-map-in": "inbound",
      "route-map-out": "outbound",
    });
    assert.equal(calls.at(-1).parameters["route-map-in"], "inbound");
    await client.sdn.controllers.create({
      id: "evpn01",
      type: "evpn",
      asn: 65001,
      fabric: "mesh-01",
      "route-map-out": "outbound",
    });
    assert.equal(calls.at(-1).parameters.fabric, "mesh-01");
    await assert.rejects(
      client.sdn.controllers.create({
        id: "evpn01",
        type: "evpn",
        asn: 65001,
        fabric: "mesh-01",
        peers: ["192.0.2.1"],
      }),
      { code: "validation" },
    );
    await assert.rejects(
      client.sdn.controllers.create({
        id: "bgp01",
        type: "bgp",
        asn: 65001,
        node: "pve01",
        peers: ["192.0.2.1"],
        "route-map-in": "pve_reserved",
      }),
      { code: "validation" },
    );
    await client.sdn.controllers.create({
      id: "isis01",
      type: "isis",
      node: "pve01",
      "isis-domain": "underlay",
      "isis-net": "49.0001.0000.0001.00",
      "isis-ifaces": ["eno1", "eno2"],
    });
    assert.equal(calls.at(-1).parameters["isis-ifaces"], "eno1,eno2");
    await assert.rejects(
      client.sdn.controllers.create({
        id: "isis02",
        type: "isis",
        node: "pve01",
        "isis-domain": "underlay",
        "isis-net": "invalid",
        "isis-ifaces": ["eno1"],
      }),
      { code: "validation" },
    );
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});

test("empty prefix replacement encodes native deletion rather than an omitted repeated form key", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures explicit native property removal rather than an empty form array. */
      async request(request) {
        calls.push(request);
        return null;
      },
    },
  });
  try {
    await client.sdn.prefixLists.configurePrefixList("public", []);
    assert.deepEqual(calls[0].parameters.delete, ["entries"]);
    assert.equal(calls[0].parameters.entries, undefined);
    assert.throws(
      () => client.sdn.routeMaps.configureEntry("outbound", 1, { match: [] }),
      { code: "validation" },
    );
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});
