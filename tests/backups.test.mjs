import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
const upid = "UPID:pve01:00000001:00000001:65000000:vzdump:103:sdk@pve:";
/** Captures backup contracts without stopping guests, scheduling jobs or deleting backups. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns queued native responses without external access. */
      async request(options) {
        calls.push(options);
        return responses.shift() ?? null;
      },
    },
  });
  return { client, calls };
}

test("backup resources are lazy and VM backup submits native vzdump with pruning disabled", async () => {
  const { client, calls } = fixture([upid]);
  try {
    const vm = client.nodes.get("pve01").qemu.get(103);
    void client.backups.jobs.get("daily-backup");
    void client.nodes.get("pve01").backups;
    void client.nodes.get("pve01").storage.get("backup").pruning;
    const backup = vm.backup;
    assert.equal(calls.length, 0);
    const task = await backup.create({
      storage: "backup",
      mode: "snapshot",
      compression: "zstd",
      bandwidthKiB: 1024,
      ioPriority: 7,
      performance: { maxWorkers: 4 },
      retention: { keepLast: 3, keepDaily: 7 },
      protected: true,
      notes: "{{guestname}}",
      notificationMode: "notification-system",
    });
    assert.equal(task.info.upid, upid);
    assert.deepEqual(calls[0].path, ["nodes", "pve01", "vzdump"]);
    assert.deepEqual(calls[0].parameters, {
      vmid: "103",
      storage: "backup",
      mode: "snapshot",
      compress: "zstd",
      bwlimit: 1024,
      ionice: 7,
      performance: "max-workers=4",
      "prune-backups": "keep-last=3,keep-daily=7",
      protected: true,
      "notes-template": "{{guestname}}",
      "notification-mode": "notification-system",
      remove: false,
    });
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});

test("node selection, explicit pruning and native OK/no-task responses are distinct", async () => {
  const { client, calls } = fixture([upid, "OK", upid]);
  try {
    const backups = client.nodes.get("pve01").backups;
    await backups.create({
      storage: "backup",
      all: true,
      exclude: [103],
      mode: "stop",
      pruneAfterBackup: true,
      retention: { keepLast: 1 },
      compression: "none",
    });
    assert.deepEqual(calls[0].parameters, {
      exclude: "103",
      storage: "backup",
      all: true,
      mode: "stop",
      remove: true,
      "prune-backups": "keep-last=1",
      compress: "0",
    });
    assert.equal(
      await backups.create({ storage: "backup", vmids: [103] }),
      null,
    );
    await backups.create({
      storage: "backup",
      pool: "production",
      mode: "suspend",
    });
    assert.equal(calls[2].parameters.pool, "production");
  } finally {
    await client.close();
  }
});

test("native scheduled jobs preserve calendar syntax and distinguish schedules from tasks", async () => {
  const { client, calls } = fixture([
    null,
    { id: "daily-backup", schedule: "mon..fri 02:00", enabled: 1 },
    [
      {
        id: "daily-backup",
        schedule: "mon..fri 02:00",
        "next-run": 1795737600,
      },
    ],
    null,
    null,
  ]);
  try {
    const job = await client.backups.jobs.create({
      id: "daily-backup",
      storage: "backup",
      schedule: "mon..fri 02:00",
      vmids: [103, 104],
      mode: "snapshot",
      compression: "zstd",
      enabled: true,
      node: "pve01",
      repeatMissed: false,
    });
    assert.equal(job.id, "daily-backup");
    assert.equal(calls[0].parameters.schedule, "mon..fri 02:00");
    assert.equal(calls[0].parameters.vmid, "103,104");
    assert.equal(calls[0].parameters.remove, false);
    assert.equal((await job.config()).enabled, true);
    assert.equal((await client.backups.jobs.list())[0].nextRun, 1795737600);
    await job.update({ enabled: false, retention: { keepAll: true } });
    assert.deepEqual(calls[3].parameters, {
      enabled: false,
      "prune-backups": "keep-all=1",
    });
    await job.delete();
    assert.deepEqual(calls[4].path, ["cluster", "backup", "daily-backup"]);
    assert.equal(calls[4].method, "DELETE");
  } finally {
    await client.close();
  }
});

test("prune preview remains nonbinding and destructive prune requires explicit retention", async () => {
  const preview = [
    {
      volid: "backup:backup/vzdump-qemu-103.vma.zst",
      mark: "protected",
      type: "qemu",
      ctime: 100,
      vmid: 103,
    },
  ];
  const { client, calls } = fixture([preview, upid]);
  try {
    const pruning = client.nodes.get("pve01").storage.get("backup").pruning;
    const [entry] = await pruning.preview({
      vmid: 103,
      type: "qemu",
      retention: { keepLast: 0 },
    });
    assert.equal(entry.mark, "protected");
    assert.equal(entry.createdAt, 100);
    assert.equal(calls[0].method, "GET");
    assert.equal(calls[0].parameters["prune-backups"], "keep-last=0");
    assert.equal(
      (await pruning.prune({ vmid: 103, retention: { keepLast: 2 } })).info
        .upid,
      upid,
    );
    assert.equal(calls[1].method, "DELETE");
    assert.deepEqual(calls[1].path, [
      "nodes",
      "pve01",
      "storage",
      "backup",
      "prunebackups",
    ]);
    await assert.rejects(pruning.prune({ vmid: 103 }), { code: "validation" });
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});

test("invalid backup selection, performance, retention and scheduler inputs fail before submission", async () => {
  const { client, calls } = fixture();
  try {
    const backups = client.nodes.get("pve01").backups;
    for (const config of [
      null,
      {},
      { storage: "backup" },
      { storage: "backup", all: false },
      { storage: "backup", all: true, vmids: [103] },
      { storage: "backup", vmids: ["103"] },
      { storage: "backup", vmids: [103], exclude: [104] },
      { storage: "backup", vmids: [103], performance: { maxWorkers: 257 } },
      {
        storage: "backup",
        vmids: [103],
        retention: { keepAll: true, keepLast: 1 },
      },
      { storage: "backup", vmids: [103], retention: {} },
      { storage: "backup", vmids: [103], ioPriority: 9 },
      { storage: "backup", vmids: [103], notes: "secret\ninvalid" },
      { storage: "backup", vmids: [103], script: "/sensitive-hook" },
    ]) {
      await assert.rejects(
        backups.create(config),
        (error) =>
          error.code === "validation" && !error.message.includes("secret"),
      );
    }
    await assert.rejects(
      client.backups.jobs.create({
        id: "../evil",
        storage: "backup",
        all: true,
        schedule: "02:00",
      }),
      { code: "validation" },
    );
    await assert.rejects(
      client.backups.jobs.create({
        id: "daily",
        storage: "backup",
        all: true,
        schedule: "",
      }),
      { code: "validation" },
    );
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("backup malformed outcomes, cancellation and shutdown preserve existing lifecycle guarantees", async () => {
  const { client, calls } = fixture([{ secret: "native" }, "unexpected"]);
  try {
    const vm = client.nodes.get("pve01").qemu.get(103);
    await assert.rejects(vm.backup.create({ storage: "backup" }), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(client.backups.jobs.get("daily").delete(), {
      code: "response",
      outcomeUnknown: true,
    });
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(
      vm.backup.create({ storage: "backup" }, { signal: controller.signal }),
      { code: "cancelled" },
    );
    assert.equal(calls.length, 2);
    await client.close();
    await assert.rejects(vm.backup.create({ storage: "backup" }), {
      code: "closed",
    });
  } finally {
    await client.close();
  }
});

test("job updates explicitly remove prior native selection fields and validate optional removals", async () => {
  const { client, calls } = fixture();
  try {
    const job = client.backups.jobs.get("daily");
    await job.update({ vmids: [103] }, { delete: ["all", "pool"] });
    assert.deepEqual(calls[0].parameters, { vmid: "103", delete: "all,pool" });
    for (const options of [
      null,
      { delete: [] },
      { delete: ["id"] },
      { delete: ["enabled"] },
    ]) {
      await assert.rejects(job.update({ enabled: false }, options), {
        code: "validation",
      });
    }
    await assert.rejects(
      client.nodes
        .get("pve01")
        .qemu.get(103)
        .backup.create({ storage: "backup", vmids: [104] }),
      { code: "validation" },
    );
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});

test("storage retention preferences never initiate pruning and preserve native protected limits", async () => {
  const { client, calls } = fixture([{ storage: "backup", type: "pbs" }]);
  try {
    const definition = client.storage.get("backup");
    await definition.update({
      type: "pbs",
      retention: { keepDaily: 7 },
      maxProtectedBackups: -1,
    });
    assert.deepEqual(calls[0].parameters, {
      "prune-backups": "keep-daily=7",
      "max-protected-backups": -1,
    });
    assert.equal(calls.length, 1);
    await assert.rejects(
      client.storage
        .get("rbd")
        .update({ type: "rbd", retention: { keepAll: true } }),
      { code: "validation" },
    );
  } finally {
    await client.close();
  }
});

test("native backup creation IDs differ from readable legacy digest IDs", async () => {
  const { client, calls } = fixture();
  try {
    assert.equal(client.backups.jobs.get("abc123:1").id, "abc123:1");
    for (const id of ["a", "1daily", "daily.backup", "a".repeat(51)]) {
      await assert.rejects(
        client.backups.jobs.create({
          id,
          storage: "backup",
          all: true,
          schedule: "02:00",
        }),
        { code: "validation" },
      );
    }
    for (const id of ["a", "local-", "local_", "local."]) {
      assert.throws(() => client.storage.get(id), { code: "validation" });
    }
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});
