# Backups

PVEKit submits native vzdump work through the existing task system. It does not
implement a backup engine, local scheduler, independent PBS client or integrity
verification service.

```ts
const vm = client.nodes.get("pve01").qemu.get(103);
const task = await vm.backup.create({
  storage: "backup",
  mode: "snapshot",
  compression: "zstd",
  protected: true,
});
if (task) {
  await task.wait();
}
```

`node.backups.create({ storage, vmids: [103, 104], ... })` selects multiple guests.
Alternatively select `all: true` with optional `exclude`, or one native `pool`.
The SDK never infers backup-all from omitted input. Resource handles are lazy.
Native `OK` without a UPID returns null: no task was started on this requesting
node, for example after a guest migrated. Null is **not** a completed backup.

Snapshot/suspend/stop are native backup modes. Stop and suspend explicitly affect
guest execution; snapshot still requires compatible guest disks/storage and can
involve native guest filesystem coordination. No additional SDK stop/restart is
performed. Verify backend-specific requirements and application consistency.

Typed settings include compression, bandwidth (KiB/s), I/O priority, compressor
threads, VM I/O workers, PBS container catalogue limits, notes, protection,
notifications and native stop/lock waiting (minutes). Privileges include VM.Backup
on selected guests and Datastore.AllocateSpace on backup storage. Performance,
bandwidth and I/O priority require Sys.Modify on /. The SDK does not expose native
root-only host hook scripts through this convenience API; raw API remains explicit.

## Native schedules

```ts
const job = await client.backups.jobs.create({
  id: "daily-backup",
  storage: "backup",
  schedule: "02:00",
  vmids: [103, 104],
  mode: "snapshot",
  compression: "zstd",
  enabled: true,
  retention: { keepDaily: 7 },
  pruneAfterBackup: false,
});
const current = await job.config();
await job.update({ enabled: false });
```

`jobs.list()` preserves native next-run evidence. Native calendar syntax is passed
unchanged, with grammar validated by PVE. Schedule reads require Sys.Audit on /;
mutations require Sys.Modify on /. Creating/deleting a schedule neither executes
nor cancels a backup. Explicitly remove previous selection settings when switching
selection: `job.update({ vmids: [103] }, { delete: ['all', 'pool'] })`.
No digest or direct run-existing-job endpoint is exposed by the pinned backup-job
API. Coordinate concurrent schedule edits in the application. Submit an explicit
one-shot node backup to run work now; it is not falsely labelled an execution of
the stored schedule. No SDK cron, background polling or implicit discovery exists.

## Retention, protection and destructive pruning

**Native vzdump defaults pruning on. PVEKit explicitly sends `remove=false` on
backup and schedule creation unless `pruneAfterBackup: true` is supplied.**
Retention settings alone never enable pruning through these creation methods.
Existing schedules keep their current native removal setting on partial updates;
updating unrelated settings does not alter their cleanup policy.

Retention supports keepAll, keepLast, keepHourly, keepDaily, keepWeekly,
keepMonthly and keepYearly. True keepAll cannot be combined with other fields.
Zero counts are preserved. Supported storage definitions also accept retention
preferences and maxProtectedBackups (native -1 means unlimited). Changing
preferences does not initiate a prune operation. An explicitly enabled schedule
with pruneAfterBackup:true authorizes future native post-backup deletions.

```ts
const storage = client.nodes.get("pve01").storage.get("backup");
const preview = await storage.pruning.preview({
  vmid: 103,
  retention: { keepLast: 3, keepDaily: 7 },
});
// Explicitly destructive. Review policy and coordinate concurrent backup changes.
const prune = await storage.pruning.prune({
  vmid: 103,
  retention: { keepLast: 3, keepDaily: 7 },
});
await prune.wait();
```

Preview is native and nonbinding: backups added/removed concurrently can change
what the next prune deletes. Destructive prune requires explicit retention, and
native permissions/protection/naming rules remain authoritative. It never deletes
protected or unrelated nonstandard-named content automatically. Backend retention
semantics differ; check PBS/file-storage behavior before enabling deletion.
Volume `.update({ protected, notes })` changes native backup metadata explicitly;
`.delete({ destroy: true })` irreversibly deletes an explicitly selected volume.

Discover backups through `storage.content.list({ content: 'backup', vmid: 103 })`.
Exact and approximate sizes, timestamps, format, notes and protection remain
separate; `raw` retains PBS verification/encryption metadata. Discovery, upload
acceptance and successful backup tasks do not prove recoverability or independent
PBS integrity verification. PBS administration, GC, sync/tape and independent
verification jobs are not a separate SDK feature in this milestone.

Local cancellation/timeouts do not cancel native backup tasks; explicit task
cancellation is a separate operation. Submitted writes are not retried. Tests use
mocks/local HTTPS only; live backup, restore and integrity drills remain required.
