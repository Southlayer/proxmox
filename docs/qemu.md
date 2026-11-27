# QEMU/KVM management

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
