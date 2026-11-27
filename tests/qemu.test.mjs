import test from "node:test";
import assert from "node:assert/strict";
import {
  ProxmoxClient,
  auth,
  ProxmoxResponseError,
  ProxmoxTask,
} from "../dist/index.js";

/** Creates an isolated native contract fixture; no network or live credentials. */
function fixture() {
  const calls = [];
  const upid = "UPID:pve01:00000001:00000001:65000000:qmstart:100:sdk@pve:";
  const state = { response: upid };
  const client = new ProxmoxClient({
    endpoint: "https://pve.example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture-only" }),
    transport: {
      /** Records validated native requests and returns explicit upstream-shaped fixture data. */
      async request(request) {
        calls.push(request);
        return state.response;
      },
    },
  });
  return {
    client,
    calls,
    state,
    upid,
    vm: client.nodes.get("pve01").qemu.get(100),
  };
}
test("QEMU handles are lazy and cluster discovery resolves current visible placement", async () => {
  const { client, calls, state, vm } = fixture();
  void vm.config;
  void client.qemu;
  assert.equal(calls.length, 0);
  state.response = [{ vmid: 100, status: "stopped", template: 1, mem: 0 }];
  assert.equal((await client.nodes.get("pve01").qemu.list())[0].template, true);
  state.response = [
    { id: "qemu/100", type: "qemu", node: "pve02", vmid: 100 },
    { id: "lxc/101", type: "lxc", node: "pve01", vmid: 101 },
  ];
  assert.equal((await client.qemu.find(100)).node, "pve02");
  assert.equal(await client.qemu.find(101), undefined);
  assert.equal(vm.node, "pve01");
  await client.close();
});
test("QEMU lifecycle preserves native verbs, zero/false and existing task handles", async () => {
  const { client, calls, vm } = fixture();
  for (const action of [
    "start",
    "stop",
    "shutdown",
    "reboot",
    "reset",
    "suspend",
    "resume",
  ]) {
    assert.ok((await vm[action]()) instanceof ProxmoxTask);
    assert.deepEqual(calls.at(-1).path, [
      "nodes",
      "pve01",
      "qemu",
      "100",
      "status",
      action,
    ]);
    assert.equal(calls.at(-1).method, "POST");
  }
  await vm.shutdown({ timeout: 0, forceStop: false });
  assert.deepEqual(calls.at(-1).parameters, { timeout: 0, forceStop: false });
  await vm.clone({ newid: 101, full: false, bwlimit: 0 });
  assert.deepEqual(calls.at(-1).parameters, {
    newid: 101,
    full: false,
    bwlimit: 0,
  });
  await vm.template();
  await vm.migrate({ target: "pve02", online: true });
  await vm.delete({ purge: false });
  assert.equal(calls.at(-1).method, "DELETE");
  await client.nodes
    .get("pve01")
    .qemu.create(102, { cores: 2, memory: 2048 }, { pool: "dev" });
  assert.deepEqual(calls.at(-1).parameters, {
    cores: 2,
    memory: 2048,
    vmid: 102,
    pool: "dev",
  });
  await client.close();
});
test("QEMU active/desired/pending config and null/UPID response semantics", async () => {
  const { client, calls, state, vm, upid } = fixture();
  state.response = { memory: 2048, digest: "a".repeat(40) };
  assert.equal((await vm.config.get()).memory, 2048);
  assert.deepEqual(calls.at(-1).parameters, { current: true });
  await vm.config.desired();
  assert.equal(calls.at(-1).parameters, undefined);
  state.response = [{ key: "balloon", value: 1024, pending: 0, delete: 0 }];
  assert.equal((await vm.config.pending())[0].pending, 0);
  state.response = null;
  assert.equal(
    await vm.configure({ balloon: 0, numa: false }, { digest: "a".repeat(40) }),
    null,
  );
  state.response = upid;
  assert.ok((await vm.config.revert(["memory"])) instanceof ProxmoxTask);
  await vm.config.remove(["description"]);
  assert.deepEqual(calls.at(-1).parameters, { delete: "description" });
  state.response = "malformed-sensitive-response";
  await assert.rejects(
    vm.start(),
    (error) => error instanceof ProxmoxResponseError && error.outcomeUnknown,
  );
  await assert.rejects(
    vm.configure({ cores: 2 }),
    (error) => error.code === "response" && error.outcomeUnknown,
  );
  await client.close();
});
test("QEMU runtime validation rejects invalid input without dispatch; close blocks handles", async () => {
  const { client, calls, vm } = fixture();
  assert.throws(() => client.nodes.get("pve01").qemu.get(99));
  for (const config of [
    { cores: 0 },
    { memory: 15 },
    { memory: 32, balloon: 64 },
    { net32: "virtio" },
    { mystery: true },
    { native: { delete: "scsi0" } },
    { cpu: "host", native: { cpu: "kvm64" } },
  ]) {
    assert.throws(() => vm.configure(config));
  }
  assert.throws(() => vm.clone({ newid: 99 }));
  assert.throws(() => vm.migrate({ target: "../pve02" }));
  assert.throws(() => vm.suspend({ statestorage: "local" }));
  assert.throws(() => vm.config.remove(["unused0"]));
  assert.throws(() => vm.start({ timeout: -1 }));
  assert.throws(() => vm.reset({ unknown: true }));
  assert.equal(calls.length, 0);
  await client.close();
  await assert.rejects(vm.start(), { code: "closed" });
  assert.equal(calls.length, 0);
});
