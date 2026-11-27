# Ceph

`client.nodes.get('pve01').ceph` creates a lazy administration resource through a
requesting Proxmox node. Status describes the distributed Ceph cluster; that node
is not a cluster identity or a guarantee that every daemon runs locally.

```ts
const ceph = client.nodes.get("pve01").ceph;
const status = await ceph.status();
console.log(status.health, status.capacity, status.osds);
```

Missing health never becomes HEALTH_OK. FSID, health checks, quorum names,
active manager, PG/pool counts, PG state combinations, native capacity and I/O /
recovery metrics remain optional; unknown fields remain in raw. Native rates are
preserved with explicit units, not calculated from one observation. No recovery
percentage/ETA, background collector or health certification is invented.
`metrics()` and `placementGroups()` each explicitly read status once.

`releases()` discovers node-specific release installability. It does **not**
install packages. The pinned API's Ceph install action is an interactive console
command, not a dedicated package-install REST operation. No SSH, arbitrary CLI or
console workaround is introduced; installation requires operator-managed supported
repositories, operating system, architecture and release prerequisites.

`initialize({ publicNetwork, clusterNetwork, size, minSize })` explicitly requests
native initial configuration and symlink setup, with Cephx enabled. Ceph must
already be installed. Set size/minSize together to avoid mismatched defaults.
Native existing-global behavior preserves FSID/auth/defaults and may ignore new
options: initialization is not a supported reconfiguration or overwrite mechanism.
It returns null acknowledgement, not a fabricated task, quorum or healthy cluster.

`crush()` returns verified native CRUSH map **text**. `rules()` returns native rule
names. Complete CRUSH mutation/PG administration is not inferred from CLI commands.
`safety('osd', 3, 'destroy')` explicitly retrieves native heuristic safety evidence;
false is never converted to true. It is not an atomic reservation, cannot eliminate
races and must not replace operational review. Generic native errors do not safely
distinguish uninstalled, uninitialized and unhealthy Ceph from remote text alone.

Reads require Sys.Audit or Datastore.Audit on /; safety requires Sys.Audit;
initialization requires Sys.Modify. Exact revisions and endpoint contracts are in
[compatibility](compatibility.md). Tests use source-shaped mocks/local HTTPS only;
no live Ceph compatibility, data safety, quorum or production certification exists.

## Monitors, managers and metadata servers

```ts
const monitors = await ceph.monitors.list();
const managers = await ceph.managers.list();
const metadataServers = await ceph.metadataServers.list();
// Explicit infrastructure mutation on the requesting node:
const task = await ceph.monitors.create({
  id: "pve02",
  addresses: ["192.0.2.2"],
});
await task.wait();
```

The requesting node controls native placement; naming a daemon after a different
node does not move the API request there. Use that node's `.ceph` when placing a
local daemon. Lists preserve native host/address/quorum/state/rank/version and raw
service/directory evidence; an advertised Ceph address may be a messenger vector,
not a single IP. MDS standby filesystem null and rank -1 are preserved.

`.get(id)` is inert; `.status()` explicitly reads the native list and selects its
entry, returning undefined when absent from that native evidence. Creating MON,
MGR or MDS returns the native task. Native first-monitor creation may also create
a manager; the SDK does not duplicate or hide that native effect. Deprecated
hotstandby configuration is not added; native MDS standby state remains readable.

**Operationally sensitive:** `.start()`, `.stop()` and `.restart()` explicitly
request a task for this one daemon. No default ceph.target operation is selected.
`.delete({ destroy: true })` explicitly removes the selected daemon and can affect
quorum, active manager availability or CephFS. It never automatically selects an
active manager, replacement daemon or unrelated cleanup. Native MON removal checks
remain authoritative; MON removal does not delete a colocated MGR. Safety checks
are nonbinding, not a promise that the cluster remains available. Reads require
Sys.Audit/Datastore.Audit; mutations require Sys.Modify on /.

## OSDs and physical devices

`ceph.osds.tree()` reads one native topology and typed OSD leaves; `.list()`
returns just the leaves without allocating resource handles. Root/bucket topology
and set flags remain raw/native evidence. Traversal is iterative, detects cycles
and duplicate OSD IDs, and visits at most 10,000 nodes in addition to the HTTP
response cap. Scope/response limits can require using raw API or separately
reviewing native large-cluster scalability; no synthetic pagination is invented.

```ts
const osds = await ceph.osds.list();
const osd = ceph.osds.get(3); // Inert; numeric IDs only.
const state = await osd.status();
const metadata = await osd.metadata();
const safety = await osd.safeToDestroy(); // Explicit, nonbinding observation.
```

OSD state preserves native host, device class/path, in/up-down evidence, CRUSH
weight/reweight, capacity bytes, utilization, PG count and latency milliseconds.
Missing capacity is not inferred. Native capacity itself may use upstream fallback
values and is not a promise about physically usable free space. `.metadata()`
reads daemon/device details and `.lvInfo('block'|'db'|'wal')` reads native remote
LVM metadata. Remote paths are never opened on the SDK host. There is no verified
native reweight mutation or existing-OSD class-change endpoint in this schema;
these values remain read-only rather than inventing CLI equivalents.

**Destructive creation:** `osds.create({ destroy: true, device: '/dev/sdX', ... })`
explicitly authorizes native ceph-volume initialization of the selected remote
devices. Optional dbDevice/dbSizeGiB and walDevice/walSizeGiB use native **binary
GiB**, including supported fractional sizes. Explicit DB/WAL sizes require their
devices. OSDs-per-device is incompatible with separate DB/WAL devices. Device class
and encryption are explicit options. Native physical-device/alias checks remain
necessary; the SDK never probes or formats devices independently.

`markIn()` / `markOut()` and `scrub({ deep })` return synchronous acknowledgement,
not fabricated UPIDs. Start/stop/restart return native tasks for that OSD only,
without automatic noout or recovery flags. **Marked out does not mean safe to
destroy**: review current health, redundancy, data migration and native safety
results, then coordinate the explicit stop/removal procedure.

**Destructive removal:** `osd.delete({ destroy: true })` requests native removal,
with underlying LV/device cleanup explicitly false. `cleanup: true` additionally
authorizes native ceph-volume zap/PV/device cleanup. Native ownership and in/up
checks remain authoritative; the SDK does not bypass them or automatically stop,
mark out, format or wipe anything. Native removal is not a data-loss guarantee,
even after a nonbinding safe-to-destroy observation.

The pinned OSD create/delete schemas omit an ACL declaration, so native API
permission checking defaults to **root@pam**, not merely Sys.Modify or an
administrator-equivalent token. This is preserved, not bypassed; use appropriately
reviewed native credentials. List/tree requires Sys.Audit or Datastore.Audit;
metadata/LV/safety require Sys.Audit; in/out/scrub/service lifecycle declare
Sys.Modify. No automatic retry, hidden cleanup or privileged credential fallback.

## Cluster flags and recovery

`ceph.flags` uses the native **cluster** `/cluster/ceph/flags` API, even when
accessed through a node handle. `.list()` and `.status(name)` read native states.
`.set(name, boolean)` changes one flag synchronously; `.update({ noout: true })`
uses the native bulk worker and returns a task. Omitted flags are untouched.
No timer, lease, automatic suppression or future restoration is introduced.

Flags can stop I/O (`pause`), prevent OSD state transitions (`noup`, `nodown`,
`noout`, `noin`), suspend recovery/backfill/rebalance, disable scrub/deep-scrub,
or suppress tiering/PG autoscaling. **Setting or clearing a flag is an explicit
infrastructure decision.** Plan operational ownership and reversal externally;
client shutdown does not silently alter cluster state. Bulk changes may partially
succeed before a worker fails, so reconcile rather than assume atomicity.
Read requires Sys.Audit; changes require Sys.Modify on /. Native status rates,
object counts and PG state combinations expose recovery activity without an
invented completion percentage or ETA.

## Pools and Proxmox storage

```ts
const create = await ceph.pools.create({
  name: "vm-nvme",
  size: 3,
  minSize: 2,
});
await create.wait();
// Separate explicit registration; creating a pool never registers storage implicitly.
await client.storage.create({
  id: "vm-nvme",
  type: "rbd",
  pool: "vm-nvme",
  content: ["images"],
});
const diskMove = await vm.disks.get("scsi0").move({ storage: "vm-nvme" });
await diskMove.wait();
```

Inspect `ceph.status()` and review actual native health before choosing mutations;
HEALTH_OK alone does not authorize a destructive action. Pool list/status preserve
ID, type, replication, PG/autoscaler configuration, CRUSH rule, usage and raw native
statistics. `.status({ verbose: true })` reads the real status endpoint, including
statistics/application data; the directory index is not falsely treated as status.
Optional native null values remain unavailable. Verified decimal integer strings
in Ceph-derived numeric fields are normalized safely, with wire values preserved
in raw. `targetSize`/`targetSizeRatio` are autoscaler hints, **not quotas**. No pool
quota-write endpoint is exposed by this pinned API.

Creation supports native replicated pools and RBD EC settings via erasureCoding
(dataChunks/codingChunks/failureDomain/deviceClass/profile). Native EC creation
makes **name-data** and **name-metadata** pools and may create an EC profile;
replication settings apply to metadata. The SDK explicitly sends add_storages=false
even though native EC creation otherwise enables registration by default. It does
not implement erasure coding or implicitly attach/migrate guest disks. Backing
profile/pool side effects are native and can be partial after a failed task.

`.update(settings)` changes only supplied native settings. Native `size` resets
`min_size`, so a size update must carry an explicit minimum. Replica/CRUSH updates
explicitly inspect the native list first (requiring audit privileges in addition
to mutation privileges); unrelated PG/autoscaler changes avoid that request.
Reductions require `allowReplicationReduction: true`. EC size/CRUSH settings that
native code would ignore are rejected before mutation; native EC minimum changes
remain explicit. No native digest exists; inspection cannot guarantee atomicity
against concurrent writers. Coordinate applications/administrators externally.

**Pinned native limitation:** `set_pool` skips unchanged fields using its snapshot
from before changing size. If a requested size change retains the same minimum,
the worker can skip restoring that minimum after Ceph resets it. The SDK rejects
that affected combination with unsupported before submitting a write. No hidden
second task, temporary unsafe minimum or guessed default is used as a workaround.
Review native version behavior/operator procedures separately for that case.

**Destructive:** `.delete({ destroy: true })` deletes the explicit pool while
retaining Proxmox storage definitions and EC profiles. `force: true` explicitly
bypasses native in-use checks; `removeErasureProfile: true` separately authorizes
native EC profile removal. Storage definitions are never removed through this
helper. Do not mistake successful task acceptance for confirmed healthy capacity
or safe data placement. Reads require Sys.Audit/Datastore.Audit, writes Sys.Modify.

## CephFS and MDS

`ceph.filesystems.list()` exposes native metadata/data pool associations, including
the complete data-pool set when available. `.get(name)` is inert; `.info()` reads
the list because the pinned API has no individual filesystem GET endpoint.
Metadata daemons use the separate `ceph.metadataServers` collection.

`filesystems.create({ name: 'shared', pgNum: 128 })` explicitly requests native
filesystem creation, including **shared_data** and **shared_metadata** backing
pools. Native creation requires running/standby MDS and rejects existing backing
pools; it does not accept arbitrary existing pool references. The SDK does not
implicitly create daemons or register storage. After the task succeeds, register
CephFS separately using `client.storage.create({ id: 'shared', type: 'cephfs',
'fs-name': 'shared', content: ['images', 'rootdir'] })` when appropriate.

**Destructive:** `filesystem.delete({ destroy: true })` removes the filesystem
while explicitly retaining pools/storage definitions. `removePools: true` separately
authorizes destruction of associated metadata/data pools; `removeStorageDefinitions:
true` separately authorizes native managed-storage cleanup. Native disabled-storage
and reference checks remain enforced. No automatic pool deletion, mounting,
guest filesystem access, POSIX service or distributed file protocol is implemented.
Reads require Sys.Audit/Datastore.Audit; mutations require Sys.Modify, with additional
native allocation permissions for explicitly requested storage cleanup as applicable.

The returned CRUSH topology also provides typed native bucket/OSD ID, name, type,
leaf and child fields through CephTopologyNode. Every reachable known field is
validated during the bounded traversal; negative bucket IDs and the synthetic
root's missing ID remain native evidence. Future properties stay unknown/raw,
without building a duplicate unbounded topology or guessing failure domains.

Pool utilization has an explicit unit boundary: native percent_used is a 0–1
ratio, exposed as usedRatio; percentUsed is that verified ratio multiplied by 100.
OSD tree utilization is already a native percentage and is left unchanged. Raw
wire evidence is preserved in both cases; no aggregate health/progress estimate
is inferred from utilization.
