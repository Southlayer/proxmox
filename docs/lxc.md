# LXC containers

`client.nodes.get(node).lxc` and `client.lxc.list()/find(vmid)` construct inert
handles and resolve ACL-visible placement explicitly. After migration, resolve a
new handle rather than retaining the old node scope.

```ts
import { LXCConfigBuilder, memory } from "@southlayer/proxmox/lxc";
const config = new LXCConfigBuilder()
  .hostname("container-01")
  .memory(memory.gib(4))
  .cores(2)
  .unprivileged(true)
  .rootfs("local-lvm:16")
  .interface(0, "name=eth0,bridge=vmbr0,ip=dhcp,ip6=auto,tag=10")
  .build();
const collection = client.nodes.get("pve01").lxc;
const task = await collection.create(200, config, {
  ostemplate: "local:vztmpl/debian-template.tar.zst",
});
await task.wait();
const container = collection.get(200);
await container.configure({ memory: 8192, swap: 0 });
await (await container.start()).wait();
```

Template and storage names are application inputs, not downloaded automatically.
Native compound strings remain explicit escape hatches in this initial slice.
Builders copy preset and returned mount/interface maps; patches replace these maps.
Memory/swap are MiB, CPU limits use native CPU time (zero means unlimited), and
mount allocation sizes use native binary GiB. Bind/device mounts can expose host
files, require privileged permissions and have different backup/migration rules.
The builder never sets up host mounts, VFIO or networking.

`configuration(false)` reads desired config; `configuration(true)` reads current
config; `pending()` retains native change evidence. `configure()` uses PUT and
returns native synchronous null, never a synthetic task. Optional digest protects
updates from concurrent writers; callers own coordination. Native config/status
responses retain unknown fields rather than claiming unverified field types.
`template()` also returns native synchronous null. Lifecycle, clone, migration,
resize and delete return native tasks. Delete requires `{ destroy: true }`.
Resize accepts absolute `20G` or relative `+2G`; shrinking is rejected upstream.
No start, HA registration, overwrite, guest reboot or cleanup is implicit.

LXC shares the host kernel and has no QEMU Guest Agent. Suspend/resume refer to
container process state, not QEMU RAM snapshots. Feature support, unprivileged
restrictions and device availability depend on the target host. Creation requires
VM.Allocate and Datastore.AllocateSpace; privileged containers additionally require
Sys.Modify on /. Config fields require their VM.Config privileges; power operations
require VM.PowerMgmt, clones VM.Clone, migration VM.Migrate, template VM.Allocate.
Firewall and vzdump reuse `container.firewall` and `container.backup`.
Restore uses create with a backup ostemplate and explicit restore=true, without
force/overwrite. Live restore and backup integrity remain unverified.

Typed builder interface() supports native guest names, static IPv4/IPv6 CIDRs,
DHCP/auto/manual, gateways, MAC, VLAN, MTU, firewall and link state. mount()/rootfs()
accept typed volume/allocation definitions; new typed allocations require whole
GiB while native strings retain fractional/native escape hatches. dns(), startup(),
features(), cpuLimit() and cpuUnits() validate and preserve false/zero settings.
Feature availability and privileged/unprivileged restrictions remain upstream.

container.config.get()/current()/pending()/revert() expose explicit configuration
states and synchronous native reversion with optional digest. Legacy configuration()
and pending() remain compatible. Snapshot list/create/configuration/rollback/delete
expose native disk/config operations; rollback start and deletion force are opt-in.
current/vzdump reserved names cannot be mutated. No RAM-state snapshot is invented.
No live snapshot, mount, networking, storage recovery or guest compatibility claim.
