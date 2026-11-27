# QEMU/KVM management

Configuration responses expose cpu/cores/sockets, MiB memory/balloon, BIOS/machine,
boot, NUMA, agent, tags/startup and disk/interface maps. Absent fields stay undefined.
Device entries retain raw text plus conservative native string properties; CPU,
boot, agent and startup compounds remain lossless text. Unknown fields survive in raw.

Optional QEMU fields explicitly set to undefined behave as omitted fields. Required
identifiers and values still fail validation. Device slots never coerce numbers,
numeric strings or arbitrary objects; bootOrder reports sanitized validation errors.

## Configuration builder

```js
import {
  VMConfigBuilder,
  cpu,
  memory,
  disk,
  nic,
} from "@southlayer/proxmox/qemu";
const config = new VMConfigBuilder()
  .name("web-01")
  .cpu(cpu.host(4))
  .memory(memory.gib(8))
  .balloon(0)
  .disk(disk.scsi(0, { storage: "local-lvm", size: "40GiB", discard: true }))
  .interface(nic.virtio(0, { bridge: "vmbr0", firewall: true }))
  .bootOrder("scsi0", "net0")
  .guestAgent(true)
  .build();
// Submit separately: await node.qemu.create(vmid, config, { pool: 'dev' });
```

Setters mutate the builder; build() returns defensive snapshots. from(config)
copies reusable presets including native scalar fields. Failed setters leave
the previous state intact. Disk/NIC helpers return typed value objects; one
serializer is shared with resource operations. Ordinary typed native objects
remain supported. No additional nested mutable builder is needed for these
compact value objects. Pool placement belongs to creation/clone options.

Memory is exact integer MiB: memory.gib(8) is 8192 MiB. Disk sizes require units:
G/GiB are binary, GB is decimal. Unsafe byte sizes and fractional MiB conversions
are rejected without rounding. New allocations use STORAGE:SIZE_IN_GiB, never
the informational size= property. NIC rates are native megabytes/s, not megabits/s;
MTU is VirtIO-only. No firewall, EFI vars disk or guest software is implicitly created.

Size strings are limited to 128 characters and parsed with exact decimal integer
arithmetic before conversion to safe integer bytes. Configuration reads normalize
the pinned native RAM property string (`2048` or `current=2048`) to MiB.
Typed read options reject raw response-envelope/parameter overrides. Runtime
validation rejects numeric strings for numeric slot indexes and inherited option
names; input errors never echo supplied values.

## Resource handles and lifecycle

Collections and VM/config handles are synchronous and perform no I/O.
`client.qemu.find(vmid)` explicitly resolves placement through ACL-filtered
discovery; undefined is not proof of global absence. Saved handles can stale
after migration; explicitly rediscover rather than automatically retrying writes.

```js
const node = client.nodes.get("pve01");
await (
  await node.qemu.create(104, { name: "web-01", cores: 2, memory: 2048 })
).wait();
const vm = node.qemu.get(104);
await (await vm.start()).wait();
const active = await vm.config.get();
const update = await vm.configure({ memory: 4096 }, { digest: active.digest });
if (update) {
  await update.wait();
}
const pending = await vm.config.pending();
```

POST configuration writes can return null for synchronous completion or a UPID;
the SDK preserves this distinction. `config.get()` explicitly reads active values;
`config.desired()` includes pending values. `config.revert(fields)` reverts named
pending changes only. Digests prevent concurrent updates remotely. Configuration
writes never automatically restart; restart requirements are not inferred.
`reboot()` explicitly applies pending changes according to upstream semantics.

Power/create/clone/template/migrate/delete operations return existing shared task
handles. Local cancellation does not stop remote execution. Errors with
`outcomeUnknown` require reconciliation before resubmission. `stop()`/`reset()`
can lose data. `delete()` destroys volumes, ACLs and firewall rules; additional
purge and unreferenced disk cleanup are explicit options. Hibernation needs
storage privileges and is resumed with `start()`.

`VMConfig.native` accepts additional native scalar configuration without collisions
with typed/control fields. Unwrapped endpoint options remain accessible through
`client.raw`. Native fields require application validation. Pool placement belongs
to create/clone options, not configuration updates.

Tests use mock contracts/local TLS fixtures. No live PVE lifecycle, storage backend
or migration compatibility is certified.

## Operation progress

Optional `/qemu` parsers are `qemuCloneProgress`, `qemuDiskMoveProgress`,
`qemuDiskImportProgress`, and `qemuMigrationProgress`. Pass one explicitly to
`task.wait({parser: qemuCloneProgress})` or watch/progress. They use the existing
shared polling system and bounded log pages, with no automatic extra pollers.
Per-volume copy messages expose `phase:'disk-copy'` and `phasePercent`, leaving
overall `percent:null`: several disks, final config and cleanup can remain.
Migration memory logs expose a phase only; retransmitted RAM and rounded log
totals cannot yield reliable overall percentages, byte counts or ETA. No evidence
or an unsupported format means unknown, including older/HA/storage-specific logs.
Fixtures derive from pinned source formats and are not live operation captures.

## Disks, NICs and snapshots

`vm.disks.get('scsi0')` and `vm.interfaces.get(0)` create inert handles.
Disk attach/import and NIC add first read desired configuration, reject occupied
slots, and send the returned SHA1 digest to prevent read/write races. A missing
digest fails safely. No unsafe overwrite fallback is attempted.

Disk `attach(definition)` allocates or attaches in a vacant slot. `detach()` only
deletes the attached config field, retaining the volume as unused. `remove({destroy:
true})` force-deletes the volume; unused0–255 handles support explicit remove/move,
not detach/resize/attach. `resize({mode:'grow',size:'10GiB'})` adds capacity;
`mode:'absolute'` asks upstream for a final size. Upstream rejects shrinking;
the SDK never emits negative sizes. Neither operation grows guest partitions or
filesystems. `move({storage,delete:false})` keeps the source by default; true
explicitly authorizes source deletion after copy. Backend capabilities remain
server-validated. Resize/move return UPIDs.

`import({storage,source,format?})` uses POST config with STORAGE:0,import-from=SOURCE.
Sources refer to remote PVE volumes or trusted node-local absolute paths, not
SDK-host files or HTTP uploads. Do not pass tenant-controlled paths or modify the
source during import. Config/import/attach/detach/remove return null or UPID.

NIC `update(config)` replaces the complete compound field; supply every property
to retain it. `remove()` deletes only that NIC field. Native hotplug can interrupt
guest networking; none of these methods changes SDN or host bridge configuration.

Snapshots expose `list()`, `create(name,options)`, `get(name).config()`, `rollback()`
and `delete()`. Listing retains the native current pseudo-entry; it cannot be used
as a real snapshot handle. Creation/rollback/deletion return tasks. Rollback can
discard newer guest state and snapshots with RAM automatically start upstream,
even with start=false. Forced deletion is explicit and may leave storage artifacts.
