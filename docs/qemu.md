# QEMU/KVM management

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
