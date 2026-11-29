# Native storage replication

```ts
await client.replication.create("200-0", "pve02", {
  schedule: "*/15",
  rate: 10,
});
const job = client.replication.get("200-0");
await job.scheduleNow("pve01"); // Native scheduling acknowledgement, not sync completion.
const status = await job.status("pve01");
```

Job IDs are VMID-jobNumber. Configuration and observations require VM.Replicate
and VM.Audit respectively on the guest. The SDK has no scheduler or storage engine.
Target is fixed in the native schema; recreate a job explicitly to change it.
Schedule uses native calendar syntax. Rate is megabytes per second (the source
schema misleadingly calls it mbps), minimum 1. Enable/disable update configuration.
Digest may protect configuration changes. Status retains native fields, including
last_sync, fail_count and error when provided; missing data never becomes zero.
Source-node handles can stale after migration; callers resolve placement explicitly.

Native replication needs replicatable local volumes, compatible storage/backend
and an eligible different target node with matching storage setup. ZFS replication
is distinct from Ceph's distributed storage and from Proxmox HA orchestration.
Not every local or shared storage plugin supports replication. Guest and backend
checks remain authoritative. A successful acknowledgement is neither a successful
sync nor a failover/recovery guarantee; observe native status and test recovery.

`job.delete()` requests native background removal with keep=true: remote target
volumes are preserved, but local replication snapshots are removed. Explicit
`delete({ removeTargetVolumes: true })` also requests removal of replicated target
volumes. No force removal, implicit rollback, host reconfiguration, resubmitted
write or automatic cleanup is performed. scheduleNow requests native execution as
soon as possible and intentionally returns the native acknowledgement, not a task.
No authorized live replication or storage-backend test has been run.

job.observation(node) adds typed synchronization evidence while status(node) retains
its existing native response. lastSuccessfulStart/lastAttemptStart/nextScheduledStart
are native Unix seconds, with zero explicitly meaning none. durationSeconds is the
last run duration; consecutiveFailures is the current failure streak. Missing pid
never becomes an invented task or success flag. Native error text is caller-owned
sensitive data and must be sanitized before tenant display/logging. No automatic
synchronization wait or retry is added.
