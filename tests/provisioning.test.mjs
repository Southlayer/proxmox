import test from "node:test";
import assert from "node:assert/strict";
import { ProvisioningExecution, VMProvisioningBuilder } from "../dist/index.js";
test("provisioning is lazy single-flight and records partial failure without rollback", async () => {
  const calls = [];
  const execution = new ProvisioningExecution([
    {
      id: "clone",
      run: async () => {
        calls.push("clone");
      },
    },
    {
      id: "configure",
      run: async () => {
        throw new Error("secret");
      },
    },
    {
      id: "start",
      run: async () => {
        calls.push("start");
      },
    },
  ]);
  assert.deepEqual(calls, []);
  const first = execution.wait();
  assert.equal(execution.wait(), first);
  await assert.rejects(first, { code: "api", outcomeUnknown: true });
  assert.deepEqual(calls, ["clone"]);
  assert.equal(execution.snapshot()[1].status, "failed");
  assert.equal(execution.snapshot()[2].status, "pending");
  await assert.rejects(execution.wait());
  assert.deepEqual(calls, ["clone"]);
  assert.ok(!JSON.stringify(execution.snapshot()).includes("secret"));
});
test("provisioning builders snapshot configuration and cancellation prevents submission", async () => {
  const config = { memory: 1024 };
  const builder = new VMProvisioningBuilder()
    .template(9000)
    .vmid(100)
    .configure(config);
  config.memory = 2048;
  assert.equal(builder.build().config.memory, 1024);
  assert.equal(builder.build().start, false);
  const controller = new AbortController();
  controller.abort();
  let writes = 0;
  await assert.rejects(
    new ProvisioningExecution([
      {
        id: "create",
        run: async () => {
          writes += 1;
        },
      },
    ]).wait({ signal: controller.signal }),
    { code: "cancelled" },
  );
  assert.equal(writes, 0);
});

test("continuation verifies identity and every stage instead of replaying completed or ambiguous writes", async () => {
  const writes = [];
  const execution = new ProvisioningExecution(
    [
      {
        id: "clone",
        run: async () => {
          writes.push("clone");
        },
      },
      {
        id: "configure",
        run: async () => {
          throw new Error("interrupted");
        },
      },
    ],
    { executionId: "run-1", identity: "cluster/node/vm/100" },
  );
  await assert.rejects(execution.wait());
  const checkpoint = execution.checkpoint();
  const denied = execution.continue(checkpoint, {
    /** Simulates failed native identity verification. */ async verifyIdentity() {
      return false;
    },
    /** Should not run after failed identity verification. */ async reconcile() {
      throw new Error("unexpected");
    },
  });
  await assert.rejects(denied.wait());
  assert.deepEqual(writes, ["clone"]);
  const blocked = execution.continue(checkpoint, {
    /** Confirms independently observed resource identity. */ async verifyIdentity() {
      return true;
    },
    /** Leaves ambiguous configure outcome blocked. */ async reconcile(stage) {
      return stage.id === "clone" ? "completed" : "blocked";
    },
  });
  await assert.rejects(blocked.wait());
  assert.deepEqual(writes, ["clone"]);
  const observed = execution.continue(checkpoint, {
    /** Confirms independently observed resource identity. */ async verifyIdentity() {
      return true;
    },
    /** Both stages are now independently observed complete. */ async reconcile() {
      return "completed";
    },
  });
  await observed.wait();
  assert.deepEqual(writes, ["clone"]);
  assert.ok(observed.snapshot().every((stage) => stage.status === "completed"));
  assert.throws(
    () =>
      execution.continue(
        { ...checkpoint, identity: "wrong" },
        {
          verifyIdentity: async () => true,
          reconcile: async () => "completed",
        },
      ),
    { code: "validation" },
  );
});
test("VM provisioning preflight and dependent stages expose task references without hidden startup", async () => {
  const { provisionVM } =
    await import("../dist/resources/provisioning/index.js");
  const events = [];
  /** Creates a task fixture with safe native identity and explicit completion. */
  function task(label) {
    return {
      /** Returns persistable native identity. */ toJSON() {
        return {
          version: 1,
          node: "pve01",
          upid: "UPID:pve01:00000001:00000002:00000003:qmclone:100:sdk@pve:",
        };
      },
      /** Completes only when explicitly awaited. */ async wait(options) {
        events.push(`wait:${label}`);
        options.onProgress?.({ percent: 50 });
      },
    };
  }
  const target = {
    configure: async () => {
      events.push("configure");
      return null;
    },
    disks: {
      /** Resolves a fake attached disk without I/O. */ get() {
        return {
          /** Captures absolute resize semantics. */ async resize(options) {
            assert.equal(options.mode, "absolute");
            events.push("resize");
            return task("resize");
          },
        };
      },
    },
    cloudInit: {
      /** Captures explicit initialization. */ async configure() {
        events.push("cloud-init");
        return null;
      },
      /** Captures explicit regeneration. */ async regenerate() {
        events.push("regenerate");
      },
    },
    firewall: {
      rules: {
        /** Captures explicit rule configuration. */ async create() {
          events.push("firewall");
        },
      },
    },
    /** Detects unwanted startup. */ async start() {
      events.push("start");
      return task("start");
    },
  };
  const source = {
    config: {
      /** Supplies verified template/current disk evidence. */ async desired() {
        events.push("read-template");
        return { raw: { template: 1, scsi0: "local:vm-9000-disk-0,size=8G" } };
      },
    },
    /** Captures one native clone. */ async clone() {
      events.push("clone");
      return task("clone");
    },
  };
  const qemu = {
    nodeName: "pve01",
    /** Performs read-only global availability validation. */ async assertVmidAvailable() {
      events.push("check-vmid");
    },
    /** Creates an inert fixture handle. */ get(vmid) {
      return vmid === 9000 ? source : target;
    },
  };
  const execution = provisionVM(qemu, {
    template: 9000,
    vmid: 100,
    config: { memory: 1024 },
    disks: [{ slot: "scsi0", size: "16GiB" }],
    cloudInit: { username: "debian" },
    firewall: [{ direction: "in", action: "DROP", enabled: false }],
  });
  assert.deepEqual(events, []);
  await execution.preflight();
  assert.deepEqual(events, ["read-template", "check-vmid"]);
  await execution.wait();
  assert.ok(events.indexOf("wait:clone") < events.indexOf("configure"));
  assert.ok(events.indexOf("wait:resize") < events.indexOf("cloud-init"));
  assert.ok(!events.includes("start"));
  assert.ok(execution.snapshot().find((stage) => stage.id === "clone").task);
});

test("guest software recipes verify OS, preserve explicit output ownership and release completed local PID state", async () => {
  const { provisionGuestSoftware, LXCProvisioningBuilder } =
    await import("../dist/resources/provisioning/index.js");
  let commands = 0;
  let released = 0;
  const output = [];
  const vm = {
    node: "pve01",
    vmid: 100,
    agent: {
      /** Provides explicit guest OS observation. */ async osInfo() {
        return { id: "debian", versionId: "13" };
      },
      /** Models explicit literal guest execution. */ async exec(
        executable,
        args,
      ) {
        assert.equal(executable, "/usr/bin/true");
        assert.deepEqual(args, []);
        commands += 1;
        return { pid: 99, exitCode: 0, stdout: "private-output", raw: {} };
      },
      /** Releases only SDK-local completed PID evidence. */ fromPID() {
        return {
          /** Never terminates remote guest work. */ release() {
            released += 1;
          },
        };
      },
    },
  };
  const execution = provisionGuestSoftware(
    vm,
    {
      id: "install",
      os: { id: "debian" },
      commands: [{ id: "verify", executable: "/usr/bin/true" }],
    },
    {
      onResult: async (stage, result) => {
        output.push(result.stdout);
      },
    },
  );
  assert.equal(commands, 0);
  await execution.wait();
  assert.equal(commands, 1);
  assert.equal(released, 1);
  assert.deepEqual(output, ["private-output"]);
  assert.equal(execution.snapshot()[1].guestPid, 99);
  assert.ok(!JSON.stringify(execution.checkpoint()).includes("private-output"));
  const wrong = provisionGuestSoftware(vm, {
    id: "wrong",
    os: { id: "windows" },
    commands: [{ id: "install", executable: "/usr/bin/true" }],
  });
  await assert.rejects(wrong.wait());
  assert.equal(commands, 1);
  const config = new LXCProvisioningBuilder()
    .vmid(200)
    .clone(9000, { full: true })
    .memory(1024)
    .swap(0)
    .unprivileged(true)
    .interface(0, { name: "eth0", ipv4: "dhcp" })
    .build();
  assert.equal(config.clone.options.full, true);
  assert.equal(config.config.swap, 0);
  assert.equal(config.create, undefined);
});
