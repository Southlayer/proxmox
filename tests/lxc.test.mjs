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
