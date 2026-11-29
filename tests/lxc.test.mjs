import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth, LXCConfigBuilder } from "../dist/index.js";

/** Models only local native contracts, retaining requests for assertions. */
function fixture() {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid:8006",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Returns distinct synchronous and task results to catch invented UPID semantics. */
      async request(request) {
        calls.push(request);
        const last = request.path.at(-1);
        if (request.method === "GET") {
          if (last === "resources") {
            return [
              { id: "lxc/200", type: "lxc", node: "pve01", vmid: 200 },
              { id: "qemu/100", type: "qemu", node: "pve01", vmid: 100 },
            ];
          }
          return { digest: "a".repeat(40) };
        }
        if (last === "config" || last === "template") {
          return null;
        }
        return "UPID:pve01:00000001:00000001:65000000:vzcreate:200:sdk@pve:";
      },
    },
  });
  return { client, calls };
}

test("LXC handles are inert and lifecycle keeps native sync/task semantics", async () => {
  const { client, calls } = fixture();
  const node = client.nodes.get("pve01");
  const ct = node.lxc.get(200);
  assert.equal(calls.length, 0);
  try {
    assert.equal((await client.lxc.find(200)).node, "pve01");
    await node.lxc.create(
      200,
      new LXCConfigBuilder()
        .hostname("test")
        .memory(512)
        .cores(2)
        .unprivileged(true)
        .build(),
      { ostemplate: "local:vztmpl/test.tar.zst" },
    );
    assert.equal(calls.at(-1).parameters.start, false);
    assert.equal(calls.at(-1).parameters.force, false);
    assert.equal(
      await ct.configure(
        { swap: 0, onboot: false },
        { digest: "a".repeat(40) },
      ),
      null,
    );
    assert.equal(calls.at(-1).method, "PUT");
    assert.equal(calls.at(-1).parameters.swap, 0);
    assert.equal(await ct.template(), null);
    assert.equal((await ct.resize("rootfs", "+2G")).node, "pve01");
    for (const action of [
      "start",
      "stop",
      "shutdown",
      "reboot",
      "suspend",
      "resume",
    ]) {
      assert.equal((await ct[action]()).node, "pve01");
      assert.deepEqual(calls.at(-1).path.slice(-2), ["status", action]);
    }
    await ct.clone(201, { full: false });
    assert.equal(calls.at(-1).parameters.newid, 201);
    assert.equal(calls.at(-1).parameters.full, false);
    assert.throws(() => ct.delete({}), { code: "validation" });
    assert.throws(() => ct.resize("mp256", "+1G"), { code: "validation" });
    await ct.delete({ destroy: true });
    assert.equal(calls.at(-1).method, "DELETE");
    assert.equal(Object.hasOwn(calls.at(-1).parameters, "destroy"), false);
  } finally {
    await client.close();
  }
});

test("LXC builder snapshots isolate slot maps and reject invalid native values", () => {
  const preset = { memory: 512, mounts: { mp0: "local:2,mp=/data" } };
  const builder = LXCConfigBuilder.from(preset).interface(
    0,
    "name=eth0,bridge=vmbr0,ip=dhcp,ip6=auto,tag=10",
  );
  preset.mounts.mp0 = "changed";
  const first = builder.build();
  first.mounts.mp0 = "changed";
  assert.equal(builder.build().mounts.mp0, "local:2,mp=/data");
  for (const config of [
    { cores: 0 },
    { memory: 15 },
    { swap: -1 },
    { cores: 8193 },
    { interfaces: { net10: "name=eth0" } },
    { mounts: { mp256: "local:2" } },
    { invented: true },
  ]) {
    assert.throws(() => new LXCConfigBuilder(config), { code: "validation" });
  }
});

// Typed compounds and snapshot operations preserve native LXC differences from QEMU.
test("LXC typed veth/mount builders and snapshot rollback keep native units and explicit start", async () => {
  const config = new LXCConfigBuilder()
    .rootfs({ storage: "local", size: "16GiB" })
    .mount(0, {
      volume: "local:vm-200-disk-1",
      path: "/data",
      backup: false,
      readOnly: false,
    })
    .interface(0, {
      name: "eth0",
      bridge: "vmbr0",
      ipv4: "192.0.2.10/24",
      gateway4: "192.0.2.1",
      ipv6: "auto",
      firewall: false,
      tag: 10,
    })
    .dns(["1.1.1.1", "2001:db8::1"], "internal.example")
    .startup({ order: 0, up: 10 })
    .features({ nesting: true, keyctl: false })
    .build();
  assert.equal(config.rootfs, "local:16");
  assert.match(config.mounts.mp0, /backup=0,ro=0/);
  assert.match(config.interfaces.net0, /ip=192\.0\.2\.10\/24/);
  assert.match(config.interfaces.net0, /firewall=0/);
  assert.equal(config.startup, "order=0,up=10");
  assert.equal(config.features, "nesting=1,keyctl=0");
  assert.throws(
    () =>
      new LXCConfigBuilder().interface(0, {
        name: "eth0",
        ipv4: "192.0.2.10/99",
      }),
    { code: "validation" },
  );
  assert.throws(
    () =>
      new LXCConfigBuilder().rootfs({
        storage: "local",
        size: "16GiB",
        path: "/not-rootfs",
      }),
    { code: "validation" },
  );
  const { client, calls } = fixture();
  try {
    const ct = client.nodes.get("pve01").lxc.get(200);
    await ct.config.current();
    assert.equal(calls.at(-1).parameters.current, true);
    await ct.config.revert(["memory", "net0"], { digest: "a".repeat(40) });
    assert.equal(calls.at(-1).parameters.revert, "memory,net0");
    await ct.snapshots.create("before-update", { description: "fixture" });
    assert.equal(calls.at(-1).parameters.snapname, "before-update");
    await ct.snapshots.rollback("before-update", { start: false });
    assert.equal(calls.at(-1).parameters.start, false);
    await ct.snapshots.delete("before-update", { force: false });
    assert.equal(calls.at(-1).method, "DELETE");
    await assert.rejects(ct.snapshots.rollback("current"), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});
