import test from "node:test";
import assert from "node:assert/strict";
import {
  ProxmoxClient,
  auth,
  FirewallRuleBuilder,
  ProxmoxUnsupportedError,
} from "../dist/index.js";

/** Captures independently verified native firewall contracts without infrastructure access. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns queued native data, unwrapped by the transport. */
      async request(options) {
        calls.push(options);
        return responses.length ? responses.shift() : null;
      },
    },
  });
  return {
    client,
    calls,
    firewall: client.firewall,
    vm: client.nodes.get("pve01").qemu.get(103),
  };
}
test("firewall scopes are lazy and unsupported collections fail without requests", async () => {
  const { client, firewall, vm, calls } = fixture();
  try {
    firewall.rules.get(0);
    firewall.aliases.get("web_ip");
    firewall.ipSets.get("web_ips");
    firewall.securityGroups.get("web").rules.get(0);
    vm.firewall.rules.get(0);
    client.nodes.get("pve01").firewall.options;
    const vnet = client.sdn.vnets.get("v002711").firewall;
    assert.throws(() => vnet.aliases, ProxmoxUnsupportedError);
    assert.throws(() => vnet.ipSets, { code: "unsupported" });
    assert.throws(() => vm.firewall.securityGroups, { code: "unsupported" });
    assert.throws(() => client.nodes.get("pve01").firewall.aliases, {
      code: "unsupported",
    });
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});
test("VM rules serialize friendly fields to native names without implicit enablement", async () => {
  const { client, vm, calls } = fixture();
  try {
    await vm.firewall.rules.create({
      direction: "in",
      action: "ACCEPT",
      protocol: "tcp",
      destinationPort: "443",
      source: "192.0.2.0/24",
      interface: "net0",
      enabled: true,
      comment: "HTTPS",
    });
    assert.deepEqual(calls[0].path, [
      "nodes",
      "pve01",
      "qemu",
      "103",
      "firewall",
      "rules",
    ]);
    assert.deepEqual(calls[0].parameters, {
      type: "in",
      action: "ACCEPT",
      proto: "tcp",
      dport: "443",
      source: "192.0.2.0/24",
      iface: "net0",
      enable: 1,
      comment: "HTTPS",
    });
    await vm.firewall.rules.create({ direction: "out", action: "DROP" });
    assert.equal(calls[1].parameters.enable, undefined);
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});
test("native firewall direction, group and interface capabilities differ by scope", async () => {
  const { client, firewall, vm, calls } = fixture();
  try {
    await firewall.rules.create({ direction: "forward", action: "DROP" });
    await client.nodes.get("pve01").firewall.rules.create({
      direction: "forward",
      action: "ACCEPT",
      interface: "vmbr0",
    });
    await client.sdn.vnets.get("v002711").firewall.rules.create({
      direction: "forward",
      action: "ACCEPT",
      protocol: "ipv6-icmp",
      icmpType: "echo-request",
      source: "2001:db8::/64",
    });
    await vm.firewall.rules.create({
      direction: "group",
      action: "web-production",
    });
    await assert.rejects(
      vm.firewall.rules.create({ direction: "forward", action: "ACCEPT" }),
      { code: "validation" },
    );
    await assert.rejects(
      client.sdn.vnets
        .get("v002711")
        .firewall.rules.create({ direction: "in", action: "DROP" }),
      { code: "validation" },
    );
    await assert.rejects(
      firewall.securityGroups
        .get("web")
        .rules.create({ direction: "group", action: "other" }),
      { code: "validation" },
    );
    await assert.rejects(
      vm.firewall.rules.create({
        direction: "in",
        action: "ACCEPT",
        interface: "vmbr0",
      }),
      { code: "validation" },
    );
    assert.equal(calls.length, 4);
  } finally {
    await client.close();
  }
});
test("typed firewall discovery preserves native missing flags, digests and unknown fields", async () => {
  const { client, firewall } = fixture([
    [
      {
        pos: 0,
        type: "in",
        action: "ACCEPT",
        enable: 0,
        digest: "a".repeat(40),
        future: 1,
      },
    ],
    { pos: 0, type: "out", action: "DROP" },
    { digest: "b".repeat(40), enable: 0, policy_in: "DROP" },
  ]);
  try {
    const [rule] = await firewall.rules.list();
    assert.equal(rule.enabled, false);
    assert.equal(rule.digest, "a".repeat(40));
    assert.equal(rule.raw.future, 1);
    assert.equal((await firewall.rules.get(0).config()).enabled, undefined);
    const options = await firewall.options.get();
    assert.equal(options.raw.policy_in, "DROP");
    assert.equal(options.policyIn, "DROP");
    assert.equal(options.enabled, false);
  } finally {
    await client.close();
  }
});
test("rule updates, reordering and deletion use separate native digest-guarded operations", async () => {
  const { client, firewall, calls } = fixture();
  try {
    const rule = firewall.rules.get(2);
    await rule.update(
      { enabled: false },
      { digest: "a".repeat(40), delete: "comment" },
    );
    await rule.move(0, { digest: "b".repeat(40) });
    await rule.delete({ digest: "c".repeat(40) });
    assert.deepEqual(calls[0].parameters, {
      enable: 0,
      digest: "a".repeat(40),
      delete: "comment",
    });
    assert.deepEqual(calls[1].parameters, {
      moveto: 0,
      digest: "b".repeat(40),
    });
    assert.equal(calls[2].method, "DELETE");
    for (const position of [-1, "0", NaN, null]) {
      assert.throws(() => firewall.rules.get(position), { code: "validation" });
    }
    await assert.rejects(
      rule.update({ comment: "same" }, { delete: "comment" }),
      { code: "validation" },
    );
    await assert.rejects(rule.move(1, { delete: "comment" }), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});
test("address/port validation permits native references and rejects injections and family conflicts", async () => {
  const { client, firewall, calls } = fixture();
  try {
    for (const source of [
      "+dc/web_ips",
      "+sdn/vnet01-all",
      "dc/web_ip",
      "192.0.2.1-192.0.2.9",
      "192.0.2.1,192.0.2.2",
      "2001:db8::/64",
    ]) {
      await firewall.rules.create({
        direction: "in",
        action: "ACCEPT",
        source,
        protocol: "udp",
        destinationPort: "53,1000:1010",
      });
    }
    const before = calls.length;
    for (const match of [
      { source: "192.0.2.1,::1" },
      { source: "192.0.2.10-192.0.2.1" },
      { source: "+set\n[OPTIONS]" },
      { source: "192.0.2.1", destination: "::1" },
      { destinationPort: "65536" },
      { destinationPort: "90:80" },
      { protocol: "256" },
      { protocol: "tcp", icmpType: "echo-request" },
      { comment: "line\nbreak" },
      { macro: "SSH\nACCEPT" },
      { interface: "net0,tag=1" },
    ]) {
      await assert.rejects(
        firewall.rules.create({ direction: "in", action: "ACCEPT", ...match }),
        { code: "validation" },
      );
    }
    assert.equal(calls.length, before);
  } finally {
    await client.close();
  }
});
test("firewall options are scope-checked and never activate or change policy implicitly", async () => {
  const { client, firewall, vm, calls } = fixture();
  try {
    await firewall.options.update({ policy_in: "DROP" });
    assert.equal(calls[0].parameters.enable, undefined);
    await vm.firewall.options.update({
      macfilter: true,
      ipfilter: true,
      dhcp: false,
    });
    await client.nodes.get("pve01").firewall.options.update({ nftables: true });
    await client.sdn.vnets
      .get("v002711")
      .firewall.options.update({ policy_forward: "DROP" });
    await assert.rejects(
      client.nodes.get("pve01").firewall.options.update({ policy_in: "DROP" }),
      { code: "validation" },
    );
    await assert.rejects(vm.firewall.options.update({ nftables: true }), {
      code: "validation",
    });
    await assert.rejects(
      client.sdn.vnets.get("v002711").firewall.options.update({ dhcp: true }),
      { code: "validation" },
    );
  } finally {
    await client.close();
  }
});
test("security group creation returns lazy shared handles and uses native direct rule paths", async () => {
  const { client, firewall, calls } = fixture([
    null,
    null,
    null,
    [{ group: "web-production", comment: "Reusable", digest: "a".repeat(40) }],
    null,
  ]);
  try {
    const group = await firewall.securityGroups.create({
      name: "web-production",
      comment: "Reusable",
    });
    assert.equal(calls.length, 1);
    await group.rules.create({
      direction: "in",
      action: "ACCEPT",
      protocol: "tcp",
      destinationPort: "443",
    });
    assert.deepEqual(calls[1].path, [
      "cluster",
      "firewall",
      "groups",
      "web-production",
    ]);
    await group.update({ comment: "Updated" }, { digest: "a".repeat(40) });
    assert.equal(calls[2].parameters.rename, "web-production");
    assert.equal((await group.info()).name, "web-production");
    await group.delete();
    assert.equal(calls[4].method, "DELETE");
  } finally {
    await client.close();
  }
});
test("aliases preserve native CRUD and rename semantics with CIDR as data", async () => {
  const { client, firewall, vm, calls } = fixture([
    null,
    { name: "web_ip", cidr: "2001:db8::1" },
    null,
    null,
  ]);
  try {
    const alias = await firewall.aliases.create({
      name: "web_ip",
      cidr: "2001:db8::1",
    });
    assert.equal((await alias.config()).digest, undefined);
    await alias.update(
      { cidr: "2001:db8::2", rename: "web_new" },
      { digest: "a".repeat(40) },
    );
    await alias.delete({ digest: "b".repeat(40) });
    assert.equal(calls[2].parameters.rename, "web_new");
    assert.equal(calls[3].parameters.digest, "b".repeat(40));
    vm.firewall.aliases.get("local_ip");
    await assert.rejects(
      firewall.aliases.create({ name: "bad/name", cidr: "192.0.2.1" }),
      { code: "validation" },
    );
  } finally {
    await client.close();
  }
});
test("IP sets support IPv4/IPv6, exclusions, metadata and explicit member deletion", async () => {
  const { client, firewall, calls } = fixture([
    null,
    null,
    [{ cidr: "2001:db8::/64", nomatch: 0, digest: "a".repeat(40) }],
    null,
    null,
    null,
    null,
  ]);
  try {
    const set = await firewall.ipSets.create({
      name: "web_ips",
      comment: "Allowed networks",
    });
    await set.add({ cidr: "2001:db8::/64", nomatch: false });
    assert.equal((await set.list())[0].nomatch, false);
    await set.updateEntry(
      "2001:db8::/64",
      { comment: "Changed" },
      { digest: "a".repeat(40) },
    );
    assert.equal(calls[3].path.at(-1), "2001:db8::/64");
    await set.remove("2001:db8::/64", { digest: "a".repeat(40) });
    await set.update(
      { comment: "Renamed", name: "web_new" },
      { digest: "b".repeat(40) },
    );
    assert.equal(calls[5].parameters.rename, "web_ips");
    await set.delete({ force: true });
    assert.equal(calls[6].parameters.force, true);
  } finally {
    await client.close();
  }
});
test("rule builder snapshots remain reusable and validate missing required inputs", () => {
  const builder = new FirewallRuleBuilder()
    .direction("in")
    .action("ACCEPT")
    .match({ protocol: "tcp", destinationPort: "443" });
  const first = builder.build();
  builder.match({ destinationPort: "80", enabled: false });
  assert.equal(first.destinationPort, "443");
  assert.equal(first.enabled, undefined);
  const preset = FirewallRuleBuilder.from(first).build();
  first.destinationPort = "22";
  assert.equal(preset.destinationPort, "443");
  assert.throws(() => new FirewallRuleBuilder().build(), {
    code: "validation",
  });
  assert.throws(
    () => new FirewallRuleBuilder().direction("bad").action("ACCEPT").build(),
    { code: "validation" },
  );
});
test("macro/reference discovery preserves native data and malformed writes remain unknown", async () => {
  const { client, firewall, calls } = fixture([
    [{ macro: "SSH", descr: "Secure Shell" }],
    [{ type: "alias", name: "web_ip" }],
    {},
  ]);
  try {
    assert.equal((await firewall.macros())[0].name, "SSH");
    assert.equal((await firewall.references())[0].name, "web_ip");
    await assert.rejects(
      firewall.rules.create({ direction: "in", action: "DROP" }),
      { code: "response", outcomeUnknown: true },
    );
    await assert.rejects(
      firewall.rules.create(
        { direction: "out", action: "DROP" },
        { signal: AbortSignal.abort() },
      ),
      { code: "cancelled", outcomeUnknown: false },
    );
    await client.close();
    await assert.rejects(firewall.rules.list(), { code: "closed" });
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});

test("malformed native rule positions are response errors rather than caller validation errors", async () => {
  const { client, firewall } = fixture([
    [{ pos: -1, type: "in", action: "DROP" }],
  ]);
  try {
    await assert.rejects(firewall.rules.list(), { code: "response" });
  } finally {
    await client.close();
  }
});
