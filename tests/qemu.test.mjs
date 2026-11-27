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
  const state = { response: upid, responses: [] };
  const client = new ProxmoxClient({
    endpoint: "https://pve.example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture-only" }),
    transport: {
      /** Records validated native requests and returns explicit upstream-shaped fixture data. */
      async request(request) {
        calls.push(request);
        if (state.responses.length > 0) {
          return state.responses.shift();
        }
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
  assert.throws(() => vm.reset({ constructor: "prototype-property" }), {
    code: "validation",
  });
  assert.throws(() => vm.configure({ signal: new AbortController().signal }), {
    code: "validation",
  });
  assert.throws(() => vm.interfaces.get("0"), { code: "validation" });
  assert.equal(calls.length, 0);
  await client.close();
  await assert.rejects(vm.start(), { code: "closed" });
  assert.equal(calls.length, 0);
});

test("QEMU response boundaries accept native RAM property strings and reject mismatched VM identity", async () => {
  const { client, state, vm } = fixture();
  for (const value of ["2048", "current=2048", 2048]) {
    state.response = { memory: value };
    assert.equal((await vm.config.get()).memory, 2048);
  }
  state.response = { vmid: 101, status: "running" };
  await assert.rejects(vm.status(), { code: "response" });
  for (const value of ["bad", "-1", "0", "9007199254740992"]) {
    state.response = { memory: value };
    await assert.rejects(vm.config.get(), { code: "response" });
  }
  await assert.rejects(vm.status({ responseEnvelope: true }), {
    code: "validation",
  });
  await assert.rejects(vm.config.get({ parameters: { current: false } }), {
    code: "validation",
  });
  await client.close();
});

test("VM config exposes supported fields without defaults and preserves native extensions", async () => {
  const { client, vm, state } = fixture();
  state.response = {
    cores: 4,
    sockets: 2,
    cpu: "host,flags=+aes",
    memory: "current=8192,future=1",
    balloon: 0,
    numa: 0,
    bios: "ovmf",
    machine: "q35",
    boot: "order=scsi0;net0",
    agent: 1,
    tags: "web;prod",
    startup: "order=1,up=0",
    scsi0: "local:disk,discard=on",
    net0: "virtio=02:00:00:00:00:01,bridge=vmbr0,firewall=0",
    extension: { future: true },
  };
  const config = await vm.config.get();
  assert.equal(config.cores, 4);
  assert.equal(config.memory, 8192);
  assert.equal(config.balloon, 0);
  assert.equal(config.numa, false);
  assert.equal(config.agent, "1");
  assert.equal(config.disks.scsi0.value, "local:disk");
  assert.equal(config.interfaces.net0.properties.firewall, "0");
  assert.deepEqual(config.raw.extension, { future: true });
  state.response = {};
  assert.equal((await vm.config.get()).cores, undefined);
  await client.close();
});

test("operation handles reuse shared task polling and pre-aborted operations never dispatch", async () => {
  const { client, calls, state, vm } = fixture();
  const first = await vm.start();
  const second = await vm.start();
  state.responses = [
    { ...first.info, status: "stopped", exitstatus: "OK" },
    { data: [], total: 0 },
  ];
  const completed = await Promise.all([
    first.wait({ interval: 1 }),
    second.wait({ interval: 1 }),
  ]);
  assert.ok(completed.every((status) => status.state === "succeeded"));
  assert.equal(
    calls.filter(
      (call) => call.method === "GET" && call.path.at(-1) === "status",
    ).length,
    1,
  );
  const count = calls.length;
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(vm.start({ signal: controller.signal }), {
    code: "cancelled",
    outcomeUnknown: false,
  });
  assert.equal(calls.length, count);
  await client.close();
});

test("disk attach/import use vacant desired slots and SHA1 digests, preserving null versus UPID", async () => {
  const { client, calls, state, vm, upid } = fixture();
  const disk = vm.disks.get("scsi0");
  assert.equal(calls.length, 0);
  state.responses = [{ digest: "a".repeat(40) }, upid];
  assert.ok(
    (await disk.attach({ storage: "local-lvm", size: "1GiB" })) instanceof
      ProxmoxTask,
  );
  assert.deepEqual(calls.at(-1).parameters, {
    scsi0: "local-lvm:1",
    digest: "a".repeat(40),
  });
  state.responses = [{ digest: "b".repeat(40) }, null];
  assert.equal(
    await disk.import({
      storage: "local",
      source: "local:import/image.qcow2",
      format: "qcow2",
    }),
    null,
  );
  assert.deepEqual(calls.at(-1).parameters, {
    scsi0: "local:0,import-from=local:import/image.qcow2,format=qcow2",
    digest: "b".repeat(40),
  });
  state.response = { digest: "a".repeat(40), scsi0: "local:existing" };
  const before = calls.length;
  await assert.rejects(disk.attach({ volume: "local:other" }), {
    code: "validation",
  });
  assert.equal(calls.length, before + 1);
  state.response = {};
  await assert.rejects(disk.attach({ volume: "local:other" }), {
    code: "response",
  });
  await client.close();
});

test("disk detach never forces deletion; remove requires explicit destruction and resize returns UPID", async () => {
  const { client, calls, state, vm } = fixture();
  const disk = vm.disks.get("scsi0");
  state.response = null;
  await disk.detach();
  assert.deepEqual(calls.at(-1).parameters, { delete: "scsi0" });
  assert.throws(() => disk.remove({ destroy: false }));
  await disk.remove({ destroy: true });
  assert.deepEqual(calls.at(-1).parameters, { delete: "scsi0", force: true });
  await vm.disks.get("unused255").remove({ destroy: true });
  assert.throws(() => vm.disks.get("unused256"));
  assert.throws(() => vm.disks.get("unused0").detach());
  state.response =
    "UPID:pve01:00000001:00000001:65000000:qmresize:100:sdk@pve:";
  assert.ok(
    (await disk.resize({ mode: "grow", size: "1G" })) instanceof ProxmoxTask,
  );
  assert.equal(calls.at(-1).method, "PUT");
  assert.equal(calls.at(-1).parameters.size, "+1073741824");
  await disk.resize({ mode: "absolute", size: "2GB" });
  assert.equal(calls.at(-1).parameters.size, "2000000000");
  assert.throws(() => disk.resize({ mode: "grow", size: "-1G" }));
  assert.throws(() => disk.resize({ mode: "shrink", size: "1G" }));
  await disk.move({ storage: "target", delete: false, bwlimit: 0 });
  assert.deepEqual(calls.at(-1).parameters, {
    storage: "target",
    delete: false,
    bwlimit: 0,
    disk: "scsi0",
  });
  await client.close();
});

test("NIC writes replace complete compounds; adding is digest-guarded and no SDN requests occur", async () => {
  const { client, calls, state, vm } = fixture();
  const nic = vm.interfaces.get(0);
  assert.equal(calls.length, 0);
  state.responses = [{ digest: "a".repeat(40) }, null];
  assert.equal(
    await nic.add({ model: "virtio", bridge: "vmbr0", firewall: false }),
    null,
  );
  assert.equal(calls.at(-1).parameters.net0, "virtio,bridge=vmbr0,firewall=0");
  state.response = null;
  await nic.update({ model: "e1000", rate: 0 });
  assert.deepEqual(calls.at(-1).parameters, { net0: "e1000,rate=0" });
  await nic.remove();
  assert.deepEqual(calls.at(-1).parameters, { delete: "net0" });
  assert.ok(calls.every((call) => call.path.at(-1) === "config"));
  await client.close();
});

test("snapshots preserve native tree/config and explicit rollback/delete task semantics", async () => {
  const { client, calls, state, vm, upid } = fixture();
  const snapshot = vm.snapshots.get("before-update");
  assert.equal(calls.length, 0);
  state.response = [
    { name: "before-update", vmstate: 0, snaptime: 1, description: "fixture" },
    { name: "current", description: "current" },
  ];
  assert.equal((await vm.snapshots.list())[0].vmstate, false);
  assert.throws(() => vm.snapshots.get("current"));
  assert.throws(() => vm.snapshots.get("../escape"));
  state.response = { memory: 1024 };
  await snapshot.config();
  assert.deepEqual(calls.at(-1).path.slice(-3), [
    "snapshot",
    "before-update",
    "config",
  ]);
  state.response = upid;
  assert.ok(
    (await vm.snapshots.create("before-update", { vmstate: false })) instanceof
      ProxmoxTask,
  );
  assert.deepEqual(calls.at(-1).parameters, {
    snapname: "before-update",
    vmstate: false,
  });
  await snapshot.rollback({ start: false });
  assert.deepEqual(calls.at(-1).parameters, { start: false });
  await snapshot.delete({ force: false });
  assert.equal(calls.at(-1).method, "DELETE");
  await client.close();
});
