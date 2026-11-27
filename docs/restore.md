# QEMU restore

Restoration is an explicit native Proxmox operation, not proof that a backup is
valid, independently verified or suitable for production recovery.

```ts
const task = await client.nodes.get("pve01").qemu.restore({
  vmid: 205,
  archive: "backup:backup/vm/103/2026-11-27T00:00:00Z",
  storage: "local-lvm",
  unique: true,
});
await task.wait();
```

The requesting node and target VMID are explicit. The typed API accepts qualified
backup storage volume references, including PBS snapshot IDs; native arbitrary
host paths/stdin remain outside this convenience API. Storage compatibility,
permissions and archive availability remain native checks. New VM creation
requires VM.Allocate on the target/pool and Datastore.AllocateSpace on target
storage; overwriting an existing VM can use the native VM.Backup permission path.
Native backup-volume access and SDN.Use requirements also apply.

**Destructive overwrite requires `overwrite: true`.** The SDK sends force=false
otherwise, relies on native VMID checks/locking rather than a racy preflight, and
never retries a submitted restore. VMID discovery is not an atomic reservation;
applications must coordinate allocations. Overwrite can replace guest data and
must be reviewed by the caller. No automatic backup deletion or prune follows.

`unique` requests native unique MAC/guest identity behavior only when explicitly
selected. `bandwidthKiB` is the native KiB/s limit; `pool` requests explicit native
pool placement. No hardware/network/credential rewrite is invented.

Both start and live-restore are explicitly false. Restored guests are never
started by this method. Starting later, checking Guest Agent readiness and
validating application/data recovery are separate explicit operations. LXC restore
remains Phase 9; shared discovery can already include container backups.

Cancellation and deadlines stop local waiting, not remote restoration. Check
`outcomeUnknown` after an unacknowledged write, inspect native state, and do not
blindly resubmit. Use the returned existing task abstraction for completion and
explicit remote task cancellation. Tests are mocks/local HTTPS, not authorized
live restore drills or PBS integrity verification.
