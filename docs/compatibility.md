# Phase 6 native network provenance

Verified 2026-11-27 against upstream mirrors and release changelogs:

- pve-network 1.6.15: `024540f0a61c90d4a39045c1ebbb3e5883a30e84`.
- pve-manager 9.3.1: `e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3`.
- pve-firewall 6.0.9: `8381d964b9f1f546a6df59fe4f9975f8eca148ef`.

Official viewer/admin pages returned 403. Source-pinned contracts are not live PVE
release, topology, guest, backend or isolation certification. All implemented
rows use mocked contracts; real integration is unverified.

SDN authority: src/PVE/API2/Network/SDN{,/Zones,/Controllers,/Vnets,/Subnets,/Ipams,/Ips}.pm,
Network/SDN/{Zones/*Plugin,Controllers/*Plugin,VnetPlugin,SubnetPlugin,Ipams/*Plugin}.pm.
Prefix S=/cluster/sdn; V=S/vnets/{vnet}. Native identifiers follow the pinned
plugin schemas. Zones/VNets require 2–8 alphanumeric characters starting with a
letter; controller IDs permit underscores/hyphens and 2–64 characters.

| API                                      | Native endpoint                              | Response          | Permissions / limitations                                                  |
| ---------------------------------------- | -------------------------------------------- | ----------------- | -------------------------------------------------------------------------- |
| zones/controllers list/config            | GET S/zones or controllers, /{id}            | array/object      | SDN ACL-filtered listing; zone config requires SDN.Allocate                |
| zones/controllers create/update/delete   | POST collection, PUT/DELETE /{id}            | null              | SDN.Allocate at native collection/resource; update digest/delete supported |
| vnets list/config/create/update/delete   | GET/POST S/vnets; GET/PUT/DELETE V           | array/object/null | SDN.Audit/Allocate by zone/VNet; no implicit apply                         |
| subnets list/config/create/update/delete | GET/POST V/subnets; GET/PUT/DELETE /{subnet} | array/object/null | SDN.Audit/Allocate on VNet; native zone-CIDR identity and overlap rules    |
| ipams CRUD                               | GET/POST S/ipams; GET/PUT/DELETE /{ipam}     | array/object/null | SDN.Allocate for mutations/config; raw may be sensitive                    |
| IPAM allocations                         | GET S/ipams/pve/status                       | array             | built-in PVE only, applied DHCP zones and ACL-filtered                     |
| address assign/update/release            | POST/PUT/DELETE V/ips                        | null              | SDN.Allocate on VNet; no GET/free-IP endpoint                              |
| pending                                  | GET zones/vnets/controllers with pending=1   | separate arrays   | sequential non-atomic; subnet differences read separately                  |
| apply                                    | PUT S                                        | UPID              | SDN.Allocate /sdn; native parent launches node workers                     |
| revertPending                            | POST S/rollback                              | null              | explicit shared pending reversion, not applied-network rollback            |
| status                                   | GET /nodes/{node}/sdn/zones                  | array             | SDN.Audit; available/pending/error native states                           |

Static routes use native prefix/via/iface/distance repeated compounds and require
a Simple dedicated VRF plus affected-node Sys.Modify. Native apply/reversion are
verified endpoints, not invented transaction guarantees. OVN, external BGP engines
and fabric/route-map administration are not implemented.

# Contract provenance

## Phase 5 Guest Agent contracts

PVE command authority: qemu-server `2f13e34784c5e0fee0df5d7e9669e732f57ef359`,
src/PVE/API2/Qemu/Agent.pm. QGA response authority: QEMU v10.1.0 commit
`f8b2f64e2336a28bf0d50b6ef8a7d8c013e9bcf3`, qga/qapi-schema.json. Viewer/admin
requests returned 403; pinned upstream source was used. All rows are mock tested,
not live-version certified. Prefix: /nodes/{node}/qemu/{vmid}/agent.

| SDK method        | Native endpoint                   | Response                          | Privileges                          |
| ----------------- | --------------------------------- | --------------------------------- | ----------------------------------- |
| ping              | POST prefix/ping                  | object with result                | VM.GuestAgent.Audit or Unrestricted |
| capabilities      | GET prefix/info                   | result version/supported_commands | same                                |
| osInfo            | GET prefix/get-osinfo             | result object                     | same                                |
| hostname          | GET prefix/get-host-name          | result host-name                  | same                                |
| networkInterfaces | GET prefix/network-get-interfaces | result array                      | same                                |
| filesystems       | GET prefix/get-fsinfo             | result array                      | same                                |

Native string arrays use ordered repeated URL-encoded keys, as verified in
pve-http-server `3d0d58d940d42bce4e5a5020e1f1b776cc437ec5`,
src/PVE/APIServer/AnyEvent.pm decode_urlencoded. Scalars retain existing encoding.

Additional verified contracts at the same qemu-server/QEMU revisions (mock tested):

| SDK method                               | Native endpoint                                                        | Response                            | Privileges / limitations                                               |
| ---------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------- |
| users/timezone/time                      | GET prefix/get-users,get-timezone,get-time                             | result array/object/nanoseconds     | Audit or Unrestricted; JSON timestamp precision limitation             |
| disks/memoryBlocks/memoryBlockInfo/vcpus | GET prefix/get-disks,get-memory-blocks,get-memory-block-info,get-vcpus | result array/object                 | Audit or Unrestricted; OS dependent                                    |
| spawn/exec                               | POST prefix/exec                                                       | direct {pid}, no result wrapper     | Unrestricted; command is repeated string array, no shell interpolation |
| process.status/wait/watch                | GET prefix/exec-status?pid=...                                         | direct status object                | Unrestricted; exited/truncation 0/1, output already decoded by PVE     |
| files.read/readBinary                    | GET prefix/file-read                                                   | direct content/bytes-read/truncated | FileRead or Unrestricted; decode=0, conservative 512 KiB SDK maximum   |
| files.write/writeBinary                  | POST prefix/file-write                                                 | null                                | FileWrite or Unrestricted; encode=0, native content 60 KiB/form 64 KiB |
| setPassword                              | POST prefix/set-user-password                                          | result object                       | Unrestricted; PVE encodes password, length 5–1024                      |
| fsFreeze/fsThaw/fsTrim                   | POST prefix/fsfreeze-freeze,fsfreeze-thaw,fstrim                       | result native data                  | FileSystemMgmt or Unrestricted; explicit only                          |
| fsFreezeStatus                           | POST prefix/fsfreeze-status                                            | result frozen/thawed                | Audit, FileSystemMgmt or Unrestricted                                  |

PVE/QemuServer/Agent.pm qemu_exec_status decodes out-data/err-data and normalizes
booleans to numeric 0/1. Exec and file responses are independently parsed rather
than unwrapped generically. No set-time, kill, env/cwd or streaming endpoint is
claimed. Native offset reads exist in this development schema but are deliberately
not exposed as a fabricated streaming API. Supported schema revisions do not
certify a released PVE/guest OS combination; authorized integration remains pending.

## Phase 4 Cloud-Init contracts

Generated cloud-config references: [Cloud-init 26.2 examples](https://docs.cloud-init.io/en/latest/reference/examples.html)
and [user-data formats](https://docs.cloud-init.io/en/latest/explanation/format/index.html).
Generated YAML is a narrowly supported JSON-compatible subset; opaque YAML is
never parsed/merged. Guest runner/file/identity semantics have golden tests only;
the cloud-init schema CLI, guest boot and datasource/backend interoperability
remain unverified. Providers are application-owned, not native API implementations.

Same pinned qemu-server revision 2f13e34784c5e0fee0df5d7e9669e732f57ef359:
QemuServer.pm cloudinit schemas, QemuServer/Network.pm ipconfig, Drive.pm
Cloud-Init drive recognition, and API2/Qemu.pm methods below. Official viewer
again returned 403. This is source/mock coverage, not live release certification.

| API                 | Endpoint                                              | Result                 | Privileges / limitations                                           |
| ------------------- | ----------------------------------------------------- | ---------------------- | ------------------------------------------------------------------ |
| configure           | POST /nodes/{node}/qemu/{vmid}/config                 | null or UPID           | VM.Config.Cloudinit; digest supported                              |
| attach/detach drive | POST config                                           | null or UPID           | VM.Config.Disk + storage allocation as needed; no force deletion   |
| getConfig           | GET config?current=1                                  | object subset + digest | VM.Audit; password can be masked                                   |
| pending             | GET /nodes/{node}/qemu/{vmid}/cloudinit               | comparison array       | VM.Audit                                                           |
| regenerate          | PUT /nodes/{node}/qemu/{vmid}/cloudinit               | null, no UPID          | VM.Config.Cloudinit; not guest execution                           |
| dump                | GET /nodes/{node}/qemu/{vmid}/cloudinit/dump?type=... | text                   | VM.Audit; user/network/meta only; password masking/meta ACL caveat |

Verified parameters: ciuser/cipassword/sshkeys/nameserver/searchdomain/ciupgrade,
citype nocloud/configdrive2/opennebula, ipconfig0–31 ip/gw/ip6/gw6 (DHCP, IPv6
auto, static CIDR), cicustom user/network/meta/vendor volume references. Vendor
dump is not supported. No REST snippet upload endpoint is claimed.

## Phase 3 QEMU contracts

Progress provenance at the same pinned revision: `QemuServer/QemuImage.pm`
and timestamp formatting from pve-guest-common `17c2695a747051d10641392c3608046046197d13`
(`src/PVE/AbstractMigrate.pm`).
prints `transferred X of Y (P%)`; `QemuServer/BlockJob.pm` prints
`JOB: transferred X of Y (P%) in DURATION`; `QemuMigrate.pm` prints
`migration active/device, transferred X of Y VM-state, SPEED/s`. Copy percentages
are per volume, exposed as phasePercent only; migration totals may include
retransmission, so percentages/ETA are unknown. Source-derived sanitized fixtures
test these formats; no live clone/move/import/migration log capture was run.

Disk/NIC writes share POST /nodes/{node}/qemu/{vmid}/config (null or UPID),
requiring VM.Config.Disk or VM.Config.Network, plus relevant storage/SDN ACLs.
Attach/add/import use a prior GET config + digest. Import is the verified
`import-from` drive property, not a fabricated upload endpoint. Explicit force
delete destroys volumes; ordinary attached-disk deletion retains unused volumes.

| Method            | Endpoint                                                | Response | Privileges / tests / limitations                                                        |
| ----------------- | ------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------- |
| disk.resize       | PUT /nodes/{node}/qemu/{vmid}/resize                    | UPID     | VM.Config.Disk; native no-shrink guarantee; contract tested                             |
| disk.move         | POST /nodes/{node}/qemu/{vmid}/move_disk                | UPID     | VM.Config.Disk + Datastore.AllocateSpace; source deletion opt-in; contract tested       |
| snapshots.list    | GET /nodes/{node}/qemu/{vmid}/snapshot                  | array    | VM.Audit; includes current pseudo-entry; contract tested                                |
| snapshot.config   | GET /nodes/{node}/qemu/{vmid}/snapshot/{name}/config    | object   | VM.Audit; contract tested                                                               |
| snapshots.create  | POST /nodes/{node}/qemu/{vmid}/snapshot                 | UPID     | VM.Snapshot; storage support required; contract tested                                  |
| snapshot.rollback | POST /nodes/{node}/qemu/{vmid}/snapshot/{name}/rollback | UPID     | VM.Snapshot or VM.Snapshot.Rollback; RAM snapshots start automatically; contract tested |
| snapshot.delete   | DELETE /nodes/{node}/qemu/{vmid}/snapshot/{name}        | UPID     | VM.Snapshot; force opt-in; contract tested                                              |

Authority: [qemu-server at 2f13e34784c5e0fee0df5d7e9669e732f57ef359](https://github.com/proxmox/qemu-server/tree/2f13e34784c5e0fee0df5d7e9669e732f57ef359),
`src/PVE/API2/Qemu.pm`, configuration in `QemuServer.pm` and `QemuServer/{Drive,Network,Memory,CPUConfig}.pm`.
This development schema includes PVE 9.2-era behavior; no released PVE version is
certified without integration tests. Official viewer/admin pages returned 403.
All rows below have mocked contract tests, not live integration coverage.
Paths use `/nodes/{node}/qemu` as prefix.

| SDK method                     | Verb/path                                                             | Response                       | Required privileges / limitation                                                           |
| ------------------------------ | --------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------ |
| qemu.list                      | GET prefix                                                            | status array                   | VM.Audit per visible VM                                                                    |
| client.qemu.find/list          | GET /cluster/resources?type=vm                                        | resource array                 | ACL filtered; no placement cache                                                           |
| qemu.create                    | POST prefix                                                           | UPID                           | VM.Allocate on VM/pool; Datastore.AllocateSpace, SDN.Use where used                        |
| vm.status                      | GET /{vmid}/status/current                                            | status object                  | VM.Audit                                                                                   |
| vm.clone                       | POST /{vmid}/clone                                                    | UPID                           | VM.Clone source; VM.Allocate destination/pool; storage/network permissions                 |
| vm.template/delete             | POST /{vmid}/template; DELETE /{vmid}                                 | UPID                           | VM.Allocate; destructive                                                                   |
| vm.migrate                     | POST /{vmid}/migrate                                                  | UPID                           | VM.Migrate; storage mapping may require VM.Config.Disk/storage ACLs; HA forwarding differs |
| power methods                  | POST /{vmid}/status/{start,stop,shutdown,reboot,reset,suspend,resume} | UPID                           | VM.PowerMgmt; hibernation also disk/storage privileges                                     |
| config.get/desired             | GET /{vmid}/config                                                    | config + digest                | VM.Audit; get sends current=1, desired includes pending                                    |
| config.pending                 | GET /{vmid}/pending                                                   | key/value/pending/delete array | VM.Audit; no restart inference                                                             |
| configure/update/revert/remove | POST /{vmid}/config                                                   | null or UPID                   | Field-specific VM.Config.*; delete/revert/digest supported; no automatic reboot            |

Typed options intentionally cover a subset; undocumented options are rejected.
VMConfigBuilder and the typed disk/NIC serializers use the same pinned config
schema: cores/sockets >=1, RAM >=16 MiB, SCSI 0–30, SATA 0–5, IDE 0–3, VirtIO
0–15, NIC 0–31, VLAN 1–4094, queues 0–64 and VirtIO MTU 1–65520. Allocation
syntax is STORAGE:SIZE_IN_GiB; size= on an existing disk is informational.
Agent freeze-fs is from this pinned development schema; older releases may use
freeze-fs-on-backup. CPU/machine availability is deliberately not inferred.
`VMConfig.native` and raw access retain explicit escape hatches. POST config is
used instead of synchronous PUT because upstream recommends it for hotplug and
storage allocation. Native null/UPID semantics are preserved.

## Phase 2 pinned contracts

| Method             | Endpoint                              | Response                  | Permission                           | Test/limitation                                    |
| ------------------ | ------------------------------------- | ------------------------- | ------------------------------------ | -------------------------------------------------- |
| tasks.list         | GET /cluster/tasks                    | synchronous recent array  | own tasks; Sys.Audit on / for all    | mocked; no upstream filters/pagination             |
| node.tasks.list    | GET /nodes/{node}/tasks               | synchronous history array | own tasks; node Sys.Audit for others | mocked; native pagination/filter parameters        |
| task.status/result | GET /nodes/{node}/tasks/{upid}/status | synchronous object        | owner or node Sys.Audit              | mocked; missing history is an error, never success |
| task.logs          | GET /nodes/{node}/tasks/{upid}/log    | synchronous array + total | owner or node Sys.Audit              | mocked; bounded pages and normalized placeholders  |
| task.cancel        | DELETE /nodes/{node}/tasks/{upid}     | synchronous null          | owner or node Sys.Modify             | mocked; acceptance is not proof of termination     |

Read from pve-manager `e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3`:
`PVE/API2/Cluster.pm`, `PVE/API2/Nodes.pm`, `PVE/API2/Tasks.pm`, `PVE/API2.pm`.
Validation/UPID/log helpers use pve-common
`54925b0ac565c164355f154b7f97d9cc031005cc`, `src/PVE/JSONSchema.pm`,
`src/PVE/UPID.pm` and `src/PVE/Tools.pm`.
Supported schema revision is pinned; no live PVE release is certified.

Reproducible source links:

- [Cluster endpoints](https://github.com/proxmox/pve-manager/blob/e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3/PVE/API2/Cluster.pm)
- [Node endpoints](https://github.com/proxmox/pve-manager/blob/e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3/PVE/API2/Nodes.pm)
- [Task endpoints](https://github.com/proxmox/pve-manager/blob/e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3/PVE/API2/Tasks.pm)
- [UPID grammar and exit semantics](https://github.com/proxmox/pve-common/blob/54925b0ac565c164355f154b7f97d9cc031005cc/src/PVE/UPID.pm)

Guest visibility requires VM.Audit on /vms/{vmid}; other resource types have their
own ACL checks. Node discovery may omit utilization without node Sys.Audit.
Recent cluster task visibility follows upstream user/token filtering; it is not
an authoritative complete task archive. Explicit node task history is available.

| Method                 | Endpoint                 | Response           | Permission                                 | Test/limitation                                                  |
| ---------------------- | ------------------------ | ------------------ | ------------------------------------------ | ---------------------------------------------------------------- |
| nodes.list / node.info | GET /nodes               | synchronous array  | authenticated; metrics need node Sys.Audit | mocked; unavailable metrics remain undefined                     |
| node.status / hardware | GET /nodes/{node}/status | synchronous object | Sys.Audit on /nodes/{node}                 | mocked; CPU hardware only, additional status fields retained raw |

| Method                               | Endpoint               | Response                   | Permission                            | Test/limitation                                        |
| ------------------------------------ | ---------------------- | -------------------------- | ------------------------------------- | ------------------------------------------------------ |
| version                              | GET /version           | synchronous version object | authenticated                         | mocked, responding node only                           |
| cluster.status                       | GET /cluster/status    | synchronous array          | Sys.Audit on /                        | mocked; standalone node may omit cluster entry         |
| cluster.resources/guests/findGuest   | GET /cluster/resources | synchronous array          | authenticated; resources ACL-filtered | mocked; no negative existence guarantee                |
| cluster.nextVmid/assertVmidAvailable | GET /cluster/nextid    | synchronous integer        | authenticated                         | mocked; no reservation; cluster next-id policy applies |

Inspected 2026-11-27. Official API viewer and administration pages returned 403.
Contracts were read from Proxmox's upstream GitHub mirrors at exact revisions:

- pve-manager `e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3`, `PVE/API2.pm`.
- pve-access-control `7596eb2310938e19cb64b61e1d0544f5eaeab264`,
  `src/PVE/API2/AccessControl.pm`.

These pin schema revisions, not a tested PVE release. No live PVE version is
certified. Response encoding and auth transport still require live verification.

| API              | Endpoint            | Result                  | Permission                      | Test status                  |
| ---------------- | ------------------- | ----------------------- | ------------------------------- | ---------------------------- |
| version          | GET /version        | synchronous object      | authenticated user              | mocked                       |
| password/renewal | POST /access/ticket | synchronous credentials | valid credentials, no API token | mocked                       |
| raw              | caller-selected     | unknown native data     | endpoint-dependent              | partial local contract tests |

Cluster/node/task contracts remain the Phase 2 base. QEMU guest, VM disk/NIC,
snapshot, Guest Agent, SDN, host networking and firewall contracts are listed in
the corresponding milestone sections. Host disk/PCI, pools, LXC, access, console, historical metrics, HA and replication
were added in subsequent sections and are no longer deferred. Storage/backup/restore contracts are listed
in Phase 7 below.

Runtime targets: Node 24 and 26 LTS. Foundation hardening checks and installed
tarball ESM/CommonJS/strict-TS consumers passed on Node 24.13.0 and
26.13.1. The CI matrix includes both targets. No subpath placeholder exports.

## Host networking contracts

Authority: pve-manager 9.3.1 revision above, PVE/API2/Network.pm confdesc and methods.
Prefix H=/nodes/{node}/network. All rows are mock tested, not live tested.

| API                  | Native endpoint              | Response                      | Permission / limitations                               |
| -------------------- | ---------------------------- | ----------------------------- | ------------------------------------------------------ |
| node.network.list    | GET H                        | array                         | authenticated, bridge/SDN ACL filtering                |
| pending              | GET H, preserving envelope   | data array + optional changes | native desired/pending metadata; no invented digest    |
| get(iface).config    | GET H/{iface}                | object                        | Sys.Audit on node; iface may be absent from response   |
| create/update/delete | POST H; PUT/DELETE H/{iface} | null                          | Sys.Modify on node; no automatic reload                |
| apply                | PUT H                        | reloadnetwork UPID            | Sys.Modify; explicit, can disconnect management        |
| revertPending        | DELETE H                     | null                          | Sys.Modify; discards shared pending host configuration |

Typed mutation fields use verified native confdesc. Host CIDRs permit host bits;
MTU 1280–65520 and VLAN 1–4094 follow this schema. Native address/netmask legacy
forms remain available through raw API; typed API uses CIDR to avoid conflicting
representations. Host DHCP-method mutation is not invented where confdesc does
not expose it. No physical link creation, OVS installation or restart is implicit.

## Firewall contracts

Authority: pve-firewall 6.0.9 revision above, src/PVE/API2/Firewall/{Cluster,Host,VM,
Vnet,Rules,Groups,Aliases,IPSet,Helpers}.pm and src/PVE/Firewall.pm option/rule
properties and direction/interface capability tables. Paths F are /cluster/firewall,
/nodes/{node}/firewall, /nodes/{node}/qemu/{vmid}/firewall, and
/cluster/sdn/vnets/{vnet}/firewall. All implemented contracts are mock tested.

| API                               | Native endpoint                                                  | Response                             | Permissions / limitations                                                         |
| --------------------------------- | ---------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------- |
| rules.list/config                 | GET F/rules or /{pos}                                            | array/object with native list digest | Sys.Audit, VM.Audit or SDN.Audit/Allocate by scope                                |
| rules.create/update/delete/move   | POST F/rules; PUT/DELETE /{pos}                                  | null                                 | Sys.Modify, VM.Config.Network or SDN.Allocate; native positional/digest semantics |
| options.get/update                | GET/PUT F/options                                                | object/null                          | native scope ACLs; supported fields differ, no implicit enablement                |
| securityGroups.list/create/update | GET/POST /cluster/firewall/groups                                | array/null                           | list authenticated; mutation Sys.Modify on /; update uses rename POST             |
| group.rules                       | GET/POST /cluster/firewall/groups/{group}; GET/PUT/DELETE /{pos} | array/object/null                    | shared cluster group, no nested groups or interface matches                       |
| group.delete                      | DELETE /cluster/firewall/groups/{group}                          | null                                 | Sys.Modify; no native digest parameter                                            |
| aliases CRUD                      | GET/POST F/aliases; GET/PUT/DELETE /{name}                       | array/object/null                    | datacenter/VM only; native digest update/delete, explicit rename                  |
| IP-set list/create/metadata       | GET/POST F/ipset                                                 | array/null                           | datacenter/VM only; metadata update/rename uses POST with rename                  |
| IP-set members                    | GET/POST F/ipset/{name}; GET/PUT/DELETE /{cidr}                  | array/object/null                    | creation has no entry digest; update/delete do; CIDR encoded once                 |
| IP-set delete                     | DELETE F/ipset/{name}                                            | null                                 | no digest; force explicitly removes members                                       |
| macros/refs                       | GET /cluster/firewall/macros; GET F/refs                         | array                                | macros datacenter only; refs datacenter/VM only                                   |

Aliases/IP sets use 2–64-character native names; groups use 2–18. New rule POST
prepends and leaves omitted enable disabled. Native create-rule digest is not an
isolated reservation; update/move/delete validate native list digests. Host and
datacenter allow forward, guests do not; VNets allow forward/group only. Native
legacy/nftables effectiveness remains an integration gate, not an SDK guarantee.
No unrelated files/rules are automatically removed, enabled or disabled.

Guest process coordination authority: QEMU v10.1.0 qga/qapi-schema.json
guest-exec-status explicitly reaps exited process metadata. SDK reads are
single-flight per client/VM/PID and terminal evidence is retained with a 32-record
admission cap and explicit release; no cross-client/restart identity is invented.

Guest statistics: GET agent/get-cpustats, get-diskstats and get-load return native
result arrays/object at the existing pinned qemu-server revision. QEMU v10.1.0
qga/qapi-schema.json defines CPU milliseconds, disk sector/I/O/ms counters and
load1m/load5m/load15m. Audit/Unrestricted permissions; mocked contracts only.

SDN locking authority: pinned pve-network API2/Network/SDN.pm lock/release_lock,
Network/SDN.pm create_global_lock/lock_sdn_config. UUID token is persisted without
TTL or principal binding. POST /cluster/sdn/lock returns token; DELETE returns
null, token or explicit force. Mutations accept lock-token; PUT apply/POST rollback
accept release-lock. Native pve-http-server extract_params reads DELETE query
only; no DELETE-body support is fabricated. SDN.Allocate on /sdn is required.

SDN apply evidence authority: API2/Network/SDN.pm create_reload_network_worker
prints node attempts and discards child UPIDs; its reloadnetworkall parent does
not await/certify child completion. Network/SDN/Zones.pm status compares local and
running config versions and interface checks. verifyApply uses GET parent task
status/log and GET /nodes/{node}/sdn/zones only. Current observations are not exact
apply-generation/worker results; mock tests cover partial/unavailable states.

## Phase 7 storage contract provenance

Storage schemas are pinned to pve-storage 9.1.26,
`3ac027fd9fcd8fdfe6bb3acb1e4b58e8cd1cfde8` (2026-11-25 source changelog).
`PVE/API2/Storage/Config.pm` and the respective `PVE/Storage/*Plugin.pm`
properties/options are authoritative. Newer development schemas are not a live
PVE release compatibility certification; older mutation responses may be null.

| SDK method             | Native endpoint           | Result                                     | Permissions                                  | Verification / limits                              |
| ---------------------- | ------------------------- | ------------------------------------------ | -------------------------------------------- | -------------------------------------------------- |
| storage.list           | GET /storage              | Definition array                           | ACL-filtered Datastore.Audit / AllocateSpace | Mock contract; optional type filter                |
| storage.get(id).config | GET /storage/{storage}    | Definition and digest                      | Datastore.Allocate                           | Mock contract; sensitive raw settings              |
| storage.create         | POST /storage             | Generated configuration object, older null | Datastore.Allocate on /storage               | Mock; plugin activation can have side effects      |
| definition.update      | PUT /storage/{storage}    | Generated configuration object, older null | Datastore.Allocate on /storage               | Mock; digest/delete, fixed fields rejected locally |
| definition.delete      | DELETE /storage/{storage} | null                                       | Datastore.Allocate on /storage               | Mock; unregisters definition/ACLs, not volumes     |

| Node storage method | Native endpoint                             | Result                  | Permissions                                                       | Verification / limits                               |
| ------------------- | ------------------------------------------- | ----------------------- | ----------------------------------------------------------------- | --------------------------------------------------- |
| node.storage.list   | GET /nodes/{node}/storage                   | Status array            | ACL-filtered Datastore.Audit / AllocateSpace                      | Mock; storage/content/enabled/target/format filters |
| storage.status      | GET /nodes/{node}/storage/{storage}/status  | Status object           | Datastore.Audit or AllocateSpace                                  | Mock; native bytes, missing values preserved        |
| content.list        | GET /nodes/{node}/storage/{storage}/content | Metadata array          | Datastore.Audit or AllocateSpace                                  | Mock; content/vmid filters, no pagination           |
| content.allocate    | POST same content path                      | Volume ID, synchronous  | Datastore.AllocateSpace                                           | Mock; native KiB/M/G size syntax                    |
| volume.info         | GET content/{volume}                        | Attributes              | Native check_volume_access                                        | Mock; full qualified volume encoded as one segment  |
| volume.update       | PUT content/{volume}                        | null                    | Native check_volume_access and attribute checks                   | Mock; notes/protected                               |
| volume.delete       | DELETE content/{volume}                     | UPID or null with delay | Datastore.Allocate, or AllocateSpace + VM.Backup for owned backup | Mock; explicit destroy:true, native protection      |

These contracts use `Storage/Status.pm` and `Storage/Content.pm` at the storage
revision above. Content copying is explicitly experimental/do-not-use upstream
and is not a supported typed feature. Generic volume import is not fabricated;
verified QEMU disk import-from is retained. No live storage compatibility claim.

| Transfer method            | Native endpoint                                   | Result              | Permissions                                                                                        | Verification / limits                                |
| -------------------------- | ------------------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| content.upload             | POST /nodes/{node}/storage/{storage}/upload       | UPID                | Datastore.AllocateTemplate                                                                         | Mock + local HTTPS streaming; iso/vztmpl/import only |
| content.download           | POST /nodes/{node}/storage/{storage}/download-url | UPID                | AllocateTemplate plus Sys.AccessNetwork on node, or native legacy Sys.Audit+Sys.Modify alternative | Mock; remote SSRF boundary, verify-certificates=true |
| content.availableTemplates | GET /nodes/{node}/aplinfo                         | Open metadata array | Authenticated user                                                                                 | Mock; no invented catalogue field schema             |
| content.downloadTemplate   | POST /nodes/{node}/aplinfo                        | UPID                | Datastore.AllocateTemplate                                                                         | Mock; native storage/template parameters             |

Upload/download contracts use pinned Storage/Status.pm above; ordered multipart
fields are independently verified in pve-http-server
`3d0d58d940d42bce4e5a5020e1f1b776cc437ec5`, `src/PVE/APIServer/AnyEvent.pm`.
Appliance methods use pve-manager `e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3`,
`PVE/API2/Nodes.pm`. Upload checks cover exact byte counts and larger-than-response-
limit request streams, not multi-gigabyte performance or live native uploads.

### Native backup and retention contracts

pve-manager `e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3`:
`PVE/API2/VZDump.pm`, `PVE/API2/Backup.pm`. Shared settings use pve-guest-common
`17c2695a747051d10641392c3608046046197d13`, `src/PVE/VZDump/Common.pm`.
Retention, protection and prune schemas use pinned pve-storage above.

| Method                                 | Native endpoint                                       | Result                                    | Permissions                                                                    | Verification / limitations                                           |
| -------------------------------------- | ----------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| vm.backup.create / node.backups.create | POST /nodes/{node}/vzdump                             | UPID, or native OK mapped to null/no-task | VM.Backup + Datastore.AllocateSpace; selected controls additionally Sys.Modify | Mock; explicit selection, remove=false unless caller enables pruning |
| backups.jobs.list / job.config         | GET /cluster/backup[/{id}]                            | Array/object                              | Sys.Audit on /                                                                 | Mock; native schedule/next-run evidence, no digest                   |
| jobs.create / job.update / job.delete  | POST /cluster/backup, PUT/DELETE /cluster/backup/{id} | null                                      | Sys.Modify on /                                                                | Mock; caller ID, native calendars, explicit property removal         |
| storage.pruning.preview                | GET /nodes/{node}/storage/{storage}/prunebackups      | Decision array                            | Datastore.Allocate, or AllocateSpace + VM.Backup with vmid                     | Mock; preview not an atomic deletion plan                            |
| storage.pruning.prune                  | DELETE same path                                      | UPID                                      | Same as preview                                                                | Mock; explicit retention, irreversible native cleanup                |

No typed run-existing-backup-job endpoint or job digest is invented. Native
backup mutation acknowledgement does not certify backup integrity or PBS recovery.

Storage IDs follow the pinned pve-common `parse_id` grammar (at least two
characters, letter first, alphanumeric last). Backup creation IDs follow
`pve-configid`; existing job handles also accept the legacy digest:counter form
and UUIDs from `PVE/VZDump.pm`, bounded to the native 50-character read limit.

| Restore method    | Native endpoint                      | Result         | Permissions                                                                                                               | Verification / limits                                                                   |
| ----------------- | ------------------------------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| node.qemu.restore | POST /nodes/{node}/qemu with archive | qmrestore UPID | VM.Allocate on target/pool or native existing-VM Backup overwrite path; target AllocateSpace and native volume/SDN checks | Mock; explicit overwrite, start=false/live-restore=false, qualified backup volumes only |

Restore uses pinned qemu-server `2f13e34784c5e0fee0df5d7e9669e732f57ef359`,
`src/PVE/API2/Qemu.pm` create_vm/archive branch. No speculative restore endpoint,
implicit start or LXC resource is added. VMID allocation races remain external.

Native upload's worker uses cp/scp and explicitly overwrites an existing target
(`Status.pm` comment and worker code). Typed uploads require `overwrite:true`;
there is no fabricated no-clobber guarantee or racy automatic preflight.

### Backup/storage progress provenance

- QEMU vzdump: pinned qemu-server `src/PVE/VZDump/QemuServer.pm` backup statusline;
  pve-guest-common `src/PVE/VZDump/Plugin.pm` INFO prefix; pve-manager VZDump guest
  start/finish coordination. Native percent covers the current guest's target
  (possibly dirty blocks), not the complete backup job.
- PBS per-image restore: proxmox-backup-qemu 2.0.4,
  `c8ac375670d24d8b84778d3fe0f0ea574b67e9a3`, `src/restore.rs`. Percent counts
  chunks, while read bytes are independently reported. Fixtures are constructed
  from this verified format, not captured from an authorized live recovery.
- Upload/import phases and file-size evidence: pinned Storage/Status.pm worker.
  Native cp/scp percentages are not fabricated. Native URL-download/hash/decompress
  phases use pve-common `54925b0ac565c164355f154b7f97d9cc031005cc`, Tools.pm;
  external wget output is left unparsed. VMA/third-party restore and experimental
  storage copy progress remain unverified rather than guessed.

## Phase 8 Ceph provenance

Native PVE administration uses pve-manager 9.3.1,
`e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3`, `PVE/API2/Ceph.pm`, related
`PVE/API2/Ceph/*`, `PVE/Ceph/Tools.pm` and the corresponding manager UI models.
Status PG capacity/count/state fields are independently verified in Ceph v20.2.0,
`69f84cc2651aa259a15bc192ddaabd3baba07489`, `src/mon/PGMap.cc` print_summary;
PVE preserves its open native status/health/MON/MGR maps. This is a pinned source
baseline, not certification of a live PVE or Ceph deployment/version combination.

| Ceph method                        | Native endpoint under /nodes/{node}/ceph | Result                    | Permissions on /             | Verification / limits                                                    |
| ---------------------------------- | ---------------------------------------- | ------------------------- | ---------------------------- | ------------------------------------------------------------------------ |
| status / metrics / placementGroups | GET status                               | Distributed status object | Sys.Audit or Datastore.Audit | Mock; optional native fields, no invented recovery ETA                   |
| releases                           | GET releases                             | Release metadata array    | Sys.Audit or Datastore.Audit | Mock; discovery only, newer schema capability                            |
| initialize                         | POST init                                | null                      | Sys.Modify                   | Mock; explicit config/symlinks, existing global preserved, Cephx enabled |
| crush                              | GET crush                                | Plain map text            | Sys.Audit or Datastore.Audit | Mock; no speculative topology parser                                     |
| rules                              | GET rules                                | Rule-name array           | Sys.Audit or Datastore.Audit | Mock; read-only                                                          |
| safety                             | GET cmd-safety                           | safe/status object        | Sys.Audit                    | Mock; heuristic, no atomic safety reservation                            |

The pinned install command is exposed through the interactive node console flow,
not a dedicated REST package-install task. No installation endpoint, SSH/CLI
fallback, health default or generic safe-to-operate guarantee is invented.

| Daemon method                          | Native Ceph endpoint                     | Result       | Permissions on /             | Verification / limits                                             |
| -------------------------------------- | ---------------------------------------- | ------------ | ---------------------------- | ----------------------------------------------------------------- |
| monitors/managers/metadataServers.list | GET mon / mgr / mds                      | Daemon array | Sys.Audit or Datastore.Audit | Mock; .get(id).status selects from native list                    |
| collection.create                      | POST mon/{id}, mgr/{id}, mds/{id}        | UPID         | Sys.Modify                   | Mock; MON addresses only; native first-MON can create MGR         |
| daemon.delete                          | DELETE mon/{id}, mgr/{id}, mds/{id}      | UPID         | Sys.Modify                   | Mock; destroy:true, no automatic replacement or colocated cleanup |
| daemon.start/stop/restart              | POST start / stop / restart with service | UPID         | Sys.Modify                   | Mock; explicit individual daemon, never default ceph.target       |

Contracts use pinned Ceph/MON.pm, MGR.pm, MDS.pm, Ceph.pm and
PVE/Ceph/Services.pm SERVICE_REGEX. Native active-manager removal and quorum
consequences remain explicit caller decisions; no safety/failover guarantee.

| OSD method                   | Native Ceph endpoint                          | Result                | Permissions on /             | Verification / limits                                                 |
| ---------------------------- | --------------------------------------------- | --------------------- | ---------------------------- | --------------------------------------------------------------------- |
| osds.tree/list / osd.status  | GET osd                                       | Native tree/object    | Sys.Audit or Datastore.Audit | Mock; bounded iterative flattening, status selects one leaf           |
| osds.create                  | POST osd                                      | UPID                  | Native default root@pam      | Mock; explicit destroy:true, BlueStore devices/sizes/encryption/class |
| osd.metadata                 | GET osd/{id}/metadata                         | osd/devices object    | Sys.Audit                    | Mock; bytes and numeric booleans, remote paths only                   |
| osd.lvInfo                   | GET osd/{id}/lv-info                          | LV object             | Sys.Audit                    | Mock; block/db/wal filters, bytes preserved                           |
| osd.markIn / markOut / scrub | POST osd/{id}/in, out, scrub                  | null                  | Sys.Modify                   | Mock; no fabricated task, optional deep scrub                         |
| osd.start/stop/restart       | POST start, stop, restart with service=osd.ID | UPID                  | Sys.Modify                   | Mock; no automatic flag management                                    |
| osd.safeToDestroy            | GET cmd-safety with osd/destroy               | Boolean/status object | Sys.Audit                    | Mock; nonbinding, not a deletion reservation                          |
| osd.delete                   | DELETE osd/{id}                               | UPID                  | Native default root@pam      | Mock; destroy:true and separate cleanup opt-in                        |

Contracts use pinned Ceph/OSD.pm and Ceph.pm. The native missing-permission default
is verified in pve-access-control `7596eb2310938e19cb64b61e1d0544f5eaeab264`,
`src/PVE/RPCEnvironment.pm::check_api2_permissions`; root API token identities are
not treated as the literal root@pam session. No typed reweight/class-change write
is invented where the pinned REST API only exposes discovery/creation options.

| Flag method         | Native endpoint                                 | Result          | Permission on / | Verification / limits                                 |
| ------------------- | ----------------------------------------------- | --------------- | --------------- | ----------------------------------------------------- |
| flags.list / status | GET /cluster/ceph/flags[/{flag}]                | Array / boolean | Sys.Audit       | Mock; numeric native booleans accepted                |
| flags.set           | PUT /cluster/ceph/flags/{flag} with value       | null            | Sys.Modify      | Mock; explicit synchronous change                     |
| flags.update        | PUT /cluster/ceph/flags with top-level booleans | UPID            | Sys.Modify      | Mock; omitted flags untouched, no atomicity guarantee |

Flag schemas/semantics use pinned `PVE/API2/Cluster/Ceph.pm` and
`PVE/Ceph/Tools.pm::get_possible_osd_flags`. Node handles do not imply node-local
flags. No automatic maintenance lease, cleanup or recovery suppression exists.

| Pool method  | Native Ceph endpoint   | Result                     | Permission on /                            | Verification / limits                                                          |
| ------------ | ---------------------- | -------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------ |
| pools.list   | GET pool               | Settings/usage array       | Sys.Audit or Datastore.Audit               | Mock; plain records, native identity pool/pool_name                            |
| pool.status  | GET pool/{name}/status | Settings/statistics object | Sys.Audit or Datastore.Audit               | Mock; optional verbose, identity id/name, not directory index                  |
| pools.create | POST pool              | UPID                       | Sys.Modify                                 | Mock; native replicated/EC pair, add_storages=false                            |
| pool.update  | PUT pool/{name}        | UPID                       | Sys.Modify; guard reads additionally audit | Mock; no silent reductions/ignored EC size/CRUSH, no digest                    |
| pool.delete  | DELETE pool/{name}     | UPID                       | Sys.Modify                                 | Mock; destroy:true, force opt-in, remove_storages=false/remove_ecprofile=false |

Pool contracts use pinned Ceph/Pool.pm and Ceph/Tools.pm. The native updater's
pre-change snapshot can skip restoring an unchanged min_size after size resets
it; affected combinations are rejected as unsupported without submission. No
hidden multi-write workaround or atomicity guarantee. Native EC creation generates
name-data/name-metadata plus an optional profile, but Proxmox storage registration
is explicitly separate. Pool quota writes have no verified exposed parameter.

| CephFS method                      | Native Ceph endpoint | Result        | Permission on /                                      | Verification / limits                                                                        |
| ---------------------------------- | -------------------- | ------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| filesystems.list / filesystem.info | GET fs               | Mapping array | Sys.Audit or Datastore.Audit                         | Mock; info selects one native association, no invented individual GET                        |
| filesystems.create                 | POST fs/{name}       | UPID          | Sys.Modify                                           | Mock; native name_data/name_metadata pools, add-storage=false, existing standby MDS required |
| filesystem.delete                  | DELETE fs/{name}     | UPID          | Sys.Modify; native cleanup permissions as applicable | Mock; destroy:true and separate pool/storage cleanup opt-ins                                 |

Contracts use pinned `PVE/API2/Ceph/FS.pm`. Existing metadata/data-pool references
are readable; custom existing-pool selection on creation has no exposed parameter.
No mounting/file-service API or implicit MDS/pool/storage destruction is invented.

Ceph PGMap.cc `dump_object_stat_sum` emits pool percent_used as a **0–1 ratio**,
while PVE's pool UI renders it through a percent formatter. The SDK preserves
usedRatio and explicitly converts percentUsed=usedRatio×100. OSD percent_used is
already a percentage in the native PVE OSD tree and is not multiplied again.
Both raw representations remain available; no storage capacity ratio is guessed.

### Phase 8 verification checkpoint

Independent clean installs passed typecheck/build, all 246 local/mock tests,
documentation/formatting, installed JavaScript and strict TypeScript ESM/CommonJS
consumers, exports and README links on Node 24.13.0 and 26.13.1, macOS ARM64.
Integrated TypeDoc generation succeeds with 12 reference warnings. Production
audits report zero findings; full audits report three moderate development-only
findings in the TypeDoc/minimatch chain (see security.md). The earlier SDK-only
snapshot reported zero findings before owner documentation tools were integrated.
Phase 7 independently passed 210 tests before Ceph began. These checks do not
certify live PVE, PBS, Ceph, guest, isolation or recovery compatibility. No
benchmark ran; further owner-generated documentation changes remain preserved.

## M9 LXC initial slice

Authority: [pve-container](https://github.com/proxmox/pve-container), revision
`44a1c931b6e66ce55b75e49b0daf0028d8426e88`, src/PVE/API2/LXC.pm,
LXC/{Config,Status}.pm and src/PVE/LXC/Config.pm. This is a source contract pin,
not live release certification. Local request tests only; target PVE 9 source.

| Method                                    | Native endpoint under /nodes/{node}/lxc | Result      | Privileges/limitations                                   |
| ----------------------------------------- | --------------------------------------- | ----------- | -------------------------------------------------------- |
| list/create                               | GET/POST collection                     | array/UPID  | VM.Audit / VM.Allocate + storage + feature checks        |
| configuration/configure                   | GET/PUT {vmid}/config                   | object/null | VM.Audit / per-field VM.Config.*, bind mounts restricted |
| pending                                   | GET {vmid}/pending                      | array       | VM.Audit; native fields retained                         |
| start/stop/shutdown/reboot/suspend/resume | POST {vmid}/status/{verb}               | UPID        | VM.PowerMgmt; container semantics                        |
| template                                  | POST {vmid}/template                    | null        | VM.Allocate; stopped container required                  |
| clone                                     | POST {vmid}/clone                       | UPID        | VM.Clone + target allocation/storage                     |
| migrate                                   | POST {vmid}/migrate                     | UPID        | VM.Migrate; no fabricated live migration                 |
| resize                                    | PUT {vmid}/resize                       | UPID        | VM.Config.Disk; volume backend growth only               |
| delete                                    | DELETE {vmid}                           | UPID        | VM.Allocate; explicit destruction intent                 |

Cluster discovery reuses verified GET /cluster/resources?type=vm and filters lxc.
Creation accepts explicit template/archive and disables start, force and ha-managed.

## M9 console descriptors

Same pinned qemu-server `2f13e34784c5e0fee0df5d7e9669e732f57ef359`,
pve-manager `e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3` and pve-container
`44a1c931b6e66ce55b75e49b0daf0028d8426e88`; API2/Qemu.pm,
PVE/API2/Nodes.pm and src/PVE/API2/LXC.pm are authoritative.

| Method                     | Native endpoint                                               | Result                                           | Privilege   |
| -------------------------- | ------------------------------------------------------------- | ------------------------------------------------ | ----------- |
| vm.console.vnc             | POST /nodes/{node}/qemu/{vmid}/vncproxy (websocket=1)         | ticket/port/user/upid/cert and optional password | VM.Console  |
| vm.console.terminal        | POST /nodes/{node}/qemu/{vmid}/termproxy (optional serial0–3) | ticket descriptor                                | VM.Console  |
| container.console.terminal | POST /nodes/{node}/lxc/{vmid}/termproxy                       | ticket descriptor                                | VM.Console  |
| node.console.terminal      | POST /nodes/{node}/termproxy                                  | ticket descriptor                                | Sys.Console |
| vm.console.spice           | POST /nodes/{node}/qemu/{vmid}/spiceproxy                     | remote-viewer config                             | VM.Console  |

Native GET scope/vncwebsocket upgrade uses port and vncticket plus HTTP auth;
returned as a descriptor only, never invoked as an ordinary JSON GET.
Local descriptor tests verify paths, private credentials and local disposal.
Actual WebSocket/terminal/RFB interoperability, session expiry and TLS for a
caller-owned adapter await authorized integration tests. No live certification.

## M9 replication

Authority: pinned pve-manager `e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3`,
PVE/API2/{Replication,ReplicationConfig}.pm and pve-guest-common
`17c2695a747051d10641392c3608046046197d13`, src/PVE/ReplicationConfig.pm.
Target source is PVE 9; live backend compatibility remains unverified.

| Method           | Native endpoint                                            | Result                                                                            | Privilege              |
| ---------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------- |
| list/info        | GET /cluster/replication[/{id}]                            | array/object                                                                      | VM.Audit, ACL-filtered |
| create/configure | POST /cluster/replication; PUT /cluster/replication/{id}   | null                                                                              | VM.Replicate           |
| enable/disable   | PUT /cluster/replication/{id}, disable=0/1                 | null                                                                              | VM.Replicate           |
| delete           | DELETE /cluster/replication/{id}, keep=1 by default in SDK | null; background removal                                                          | VM.Replicate           |
| status           | GET /nodes/{node}/replication/{id}/status                  | object                                                                            | VM.Audit               |
| scheduleNow      | POST /nodes/{node}/replication/{id}/schedule_now           | native acknowledgement; schema string, implementation has no explicit UPID return | VM.Replicate           |

Local tests cover serialization, immutable target, native acknowledgement semantics,
identifier validation and explicit target-volume destruction policy.

## M9 HA initial slice

Authority: [pve-ha-manager](https://github.com/proxmox/pve-ha-manager) revision
`c86bca477f4e10763c470526ca33f8e2d656593b`, src/PVE/API2/HA/
{Resources,Rules,Status,Groups}.pm and HA/{Resources,Rules}.pm plus rule plugins.
Maintenance uses the pinned pve-manager PVE/API2/Nodes.pm. PVE 9 source contract,
not certification of every PVE 9 point release. No automatic version fallback.

| Method                            | Endpoint                                                       | Result                                               | Privilege                    |
| --------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------- | ---------------------------- |
| resources.list/info               | GET /cluster/ha/resources[/{sid}]                              | array/object                                         | Sys.Audit on /               |
| resources.create/configure/delete | POST collection; PUT/DELETE {sid}                              | null                                                 | Sys.Console on /             |
| resource.migrate/relocate         | POST /cluster/ha/resources/{sid}/{verb}, node                  | native acknowledgement object                        | Sys.Console on /             |
| status                            | GET /cluster/ha/status/current                                 | heterogeneous quorum/master/LRM/service observations | Sys.Audit on /               |
| maintenance                       | PUT /nodes/{node}/maintenance, maintenance-mode=enable/disable | null                                                 | Sys.Modify on /              |
| rules.list/create                 | GET/POST /cluster/ha/rules                                     | array/null                                           | Sys.Audit / Sys.Console on / |

Local tests cover native paths, scalar preservation, acknowledgements and no
implicit task/convergence claims. Rule/group lifecycle completion and live
failover/evacuation verification remain pending.

## M9.1 historical metrics

Authority: existing pinned pve-manager PVE/API2/Nodes.pm, qemu-server
src/PVE/API2/Qemu.pm, pve-container src/PVE/API2/LXC.pm and pve-storage
src/PVE/API2/Storage/Status.pm. GET scope/rrddata returns an array of native
numeric buckets; timeframe is required, cf optionally AVERAGE/MAX. Node timeframe
also includes decade; guest/storage windows stop at year. Privileges: Sys.Audit,
VM.Audit, or storage Datastore.Audit/Datastore.AllocateSpace as appropriate.
Local tests verify all four paths, native query serialization, scope limitations,
malformed measurements and preserved gaps/zero. Live metric availability and
release/backend-specific field sets remain unverified; no normalized usage claim.

## Native access administration

Authority: pve-access-control revision `7596eb2310938e19cb64b61e1d0544f5eaeab264`,
src/PVE/API2/{User,Group,Role,ACL,AccessControl,Domains}.pm. PVE 9 source contracts.
GET/POST /access/users, GET/PUT/DELETE /access/users/{userid}; native null writes.
Groups/roles use the equivalent native family paths; roles accept privs and group
membership uses user groups/append. ACL GET/PUT /access/acl uses delete=1 for removal,
not DELETE. Password PUT /access/password disallows token authentication. GET
/access/permissions accepts userid (including full token ID) and optional path.
GET /access/domains discovers realms. Per-user token GET collection and
GET/POST/PUT/DELETE /access/users/{userid}/token/{tokenid}; creation returns info,
full-tokenid and a one-time value. Token writes are never retried. Required native
permissions and caveats are in access.md. Local request/secret-handling tests only;
no live authorization certification.

### Comprehensive QEMU metrics evidence

Same qemu-server pin, src/PVE/API2/Qemu.pm status/current (GET, VM.Audit) calls
vmstatus(vmid, 1). src/PVE/QemuServer.pm vmstatus_return_properties and callbacks
verify memhost host bytes, mem balloon-or-host bytes, maxmem allocation bytes,
netin/netout and diskread/diskwrite cumulative bytes, nics counters, QMP blockstat
rd_bytes/wr_bytes, pressure{cpu,memory,io}{some,full} avg10 percentages and
ballooninfo total_mem/free_mem subtraction. Full status has no guaranteed guest
application-memory estimate. History reuses rrddata and preserves existing rrd().
Current timestamp is local milliseconds; RRD time is native seconds. Local tests
cover provenance, overhead exceeding allocation, gaps, per-device data, rates,
reset/restart/identity boundaries, cancellation, return and shutdown. No live
counter accuracy, balloon availability or monitoring certification is claimed.

## Placement observation contracts

Placement introduces no mutation endpoint. Default provider reuses existing pinned
GET /nodes, /cluster/resources?type=vm, /cluster/ha/status/current and per-node
status, storage and network endpoints. Native guest maxcpu/maxmem describe visible
configured allocation; node status separates cpuinfo.cores/cpus and host memory.
Native permissions/ACL filtering remain authoritative. Unknown thickness,
maintenance, template, hardware or label evidence is never invented. Pure provider
fixtures test planning independently from live infrastructure. No live capacity,
compatibility or provisioning guarantee is claimed.

## Certificate and ACME contracts

Pinned pve-manager PVE/API2/{Certificates,ACME,ACMEAccount,NodeConfig}.pm and
PVE/NodeConfig.pm. Certificate metadata authority: pve-common revision
`54925b0ac565c164355f154b7f97d9cc031005cc`, src/PVE/Certificate.pm.
GET /nodes/{node}/certificates/info returns metadata array (authenticated).
POST /nodes/{node}/certificates/custom accepts certificates/key/force/restart and
returns certificate info; DELETE accepts restart and returns null. Both require
Sys.Modify on /nodes/{node}/certificates. ACME POST/PUT scope/acme/certificate
orders/renews and returns UPID; remote workers restart pveproxy. Node ACME config
uses PUT /nodes/{node}/config (Sys.Modify on /), acme/acmedomain0–4 plus digest.
GET/POST /cluster/acme/account and GET/PUT/DELETE /cluster/acme/account/{name}
list/register/read/update/deactivate; mutations return native worker UPIDs and
have root-default schema permissions. EAB paired fields are sensitive. Local
serialization, operation-type and chain-inspection fixtures only; live CA and
management-connectivity verification remains outstanding.

HA lifecycle completion uses the same pinned HA source: GET/POST
/cluster/ha/groups and GET/PUT/DELETE /cluster/ha/groups/{group};
GET/PUT/DELETE /cluster/ha/rules/{rule}. Writes return synchronous null and require
Sys.Console on /; reads require Sys.Audit. Legacy groups are rejected after native
migration; rules require that migration. Update rule disable=false is serialized
as delete=disable because update_rule removes false input before updating stored
configuration. Tests cover this source-specific re-enable regression and digests.

## Hardware discovery, mappings and passthrough

Existing pinned pve-manager PVE/API2/Hardware/{PCI,USB}.pm and
PVE/API2/Cluster/Mapping/{PCI,USB}.pm; pinned pve-guest-common
src/PVE/Mapping/{PCI,USB}.pm define repeated map compounds and capability flags.
GET /nodes/{node}/hardware/pci (verbose, pci-class-blacklist), /hardware/usb and
/hardware/pci/{pci-id-or-mapping}/mdev return native discovery arrays. Mapping
GET/POST /cluster/mapping/{pci|usb} and GET/PUT/DELETE {id} expose synchronous
configuration writes, native digests and Mapping.Modify/Audit/Use ACLs.
Pinned qemu-server src/PVE/QemuServer/{PCI,USB}.pm plus schema loops define
hostpci0–15 and usb0–13, source exclusivity, native GPU/mdev flags and host syntax.
Guest config POST and vacant-slot digest protection reuse existing QEMU contracts.
Local tests verify compounds, false flags, repeated maps, bounds and digest use;
no host preparation, device availability or live migration certification.

## Advanced native node/cluster administration

Pinned pve-manager PVE/API2/{Nodes,Services,APT,Subscription,Capabilities}.pm:
GET /nodes/{node}/{dns,time,subscription,capabilities}; PUT dns (search,dns1–3),
PUT time (timezone); DNS writes can restart postfix. GET apt/update is read-only,
GET apt/repositories returns object. GET services and services/{id}/state;
POST services/{id}/{start|stop|restart|reload} returns UPID. POST node/status with
command reboot/shutdown returns null and requires Sys.PowerMgmt. Sys.Audit reads,
Sys.Modify writes and Sys.Syslog logs apply as documented in node-administration.md.
GET syslog returns line objects; GET journal is a native gzip JSON download (not
a data envelope) with string or structured entries. Local transport tests bound
both compressed and decompressed payloads. Cluster configuration source pin:
pve-cluster `2a8bc69a99a399771d746d7a76e42ab3ff75cc0e`,
src/PVE/API2/ClusterConfig.pm: GET /cluster/config/nodes (array), GET
/cluster/config/totem (object), Sys.Audit on /. Membership mutations not wrapped.
All new operations have local contracts only, with no live host verification.

Realm management: same access-control pin, API2/Domains.pm and Auth/{LDAP,AD,OpenId}.pm.
GET/POST /access/domains and GET/PUT/DELETE /access/domains/{realm}; null writes,
Realm.Allocate on /access/realm. Local plugin discriminator is omitted on update;
LDAP/AD creation explicitly defaults mode=ldaps, verify=1. Pinned AccessControl.pm
sets special role Administrator to the complete valid_privs map; privilege discovery
uses GET /access/roles/Administrator (authenticated), not a fabricated endpoint.
Local tests verify defaults, partial updates and catalog path. No live directory,
interactive SSO, synchronization or realm-connectivity certification.

LXC completion uses the same pve-container pin, Config.pm netconf_desc,
rootfs/mp feature descriptors and API2/LXC/{Config,Snapshot}.pm. Snapshot
GET/POST /nodes/{node}/lxc/{vmid}/snapshot and GET saved config,
POST {snapshot}/rollback (optional start), DELETE {snapshot} (optional force)
return native tree/config or UPID as appropriate. VM.Audit reads, VM.Snapshot
create/delete and VM.Snapshot/VM.Snapshot.Rollback rollback privileges apply.
PUT config revert uses explicit native key list/digest and returns null. Typed
network compounds use IPv4/IPv6 CIDR/modes, VLAN 1–4094, MTU 64–65535, native
megabytes/sec rate. Root/mount typed allocations use whole binary GiB; raw native
strings preserve other supported formats. Local validation and request tests only.

Placement storage capability correction: pinned pve-storage status exposes native
content categories; candidates require images (QEMU) or rootdir (LXC), never
backup-only capacity. Exact image/rootdir volume sizes use existing native content
listing and retain ACL/size gaps. Pinned LVMPlugin.pm lvcreate/alloc_image and
LvmThinPlugin.pm alloc_image establish only LVM thick and LVM-thin thin evidence;
other backends remain unknown. Local template identity comes from native template
flags or requested native content inventory. No CPU model catalog is misrepresented
as hardware/migration compatibility proof.

## Resource pool extension

Pinned pve-manager e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3,
`PVE/API2/Pool.pm`, and access-control 7596eb2310938e19cb64b61e1d0544f5eaeab264
`verify_poolname` establish nested pool grammar (at most three levels).

| SDK                                   | Native endpoint | Parameters / response                                            | Privileges / evidence                                                       |
| ------------------------------------- | --------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------- |
| pools.list / pool.info / members.list | GET /pools      | Optional poolid query; array of pool records including members   | Pool.Audit; source/local; live pending                                      |
| pools.create                          | POST /pools     | poolid, comment; null acknowledgement                            | Pool.Allocate; source/local; live pending                                   |
| pool.configure                        | PUT /pools      | poolid, comment, vms, storage, network, delete, allow-move; null | Pool.Allocate plus native resource restrictions; source/local; live pending |
| pool.delete                           | DELETE /pools   | poolid; null, does not delete guest/storage resources            | Pool.Allocate; source/local; live pending                                   |

Modern collection endpoints support nested pool IDs without deprecated child
path ambiguity. Network memberships are version-dependent; no older-version
support is inferred from the pinned current source.

## External metric destinations

pve-manager e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3,
`PVE/API2/Cluster/MetricServer.pm` and `PVE/Status/{Plugin,InfluxDB,Graphite}.pm`:

| SDK                           | Native endpoint                     | Native contract                                                     | Privilege / evidence                       |
| ----------------------------- | ----------------------------------- | ------------------------------------------------------------------- | ------------------------------------------ |
| metricServers.list            | GET /cluster/metrics/server         | summary array: id/type/server/port/disable                          | Sys.Audit on /; source/local; live pending |
| server.info                   | GET /cluster/metrics/server/{id}    | plugin config object; SDK strips token                              | Sys.Audit; source/local; live pending      |
| metricServers.create          | POST /cluster/metrics/server/{id}   | native plugin fields/type; null; native destination connection test | Sys.Modify; source/local; live pending     |
| server.configure / setEnabled | PUT /cluster/metrics/server/{id}    | native plugin fields or disable; null; destination test             | Sys.Modify; source/local; live pending     |
| server.delete                 | DELETE /cluster/metrics/server/{id} | null acknowledgement; exporter config removal                       | Sys.Modify; source/local; live pending     |

Ports follow the pinned schema range 1–65536 (actual transport may reject an
unusable port); MTU 512–65536 bytes, Graphite timeout nonnegative integer seconds,
InfluxDB max-body-size positive bytes. No earlier-release support is inferred.
OpenTelemetry exists in the pinned source but is not part of this typed subset.

## Native notifications

Pinned pve-manager e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3,
`PVE/API2/Cluster/Notifications.pm` verifies the following synchronous contracts:

| Native endpoint                                                 | Methods / parameters                                              | Response                          | Privileges / evidence                                                                                              |
| --------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| /cluster/notifications/endpoints/{sendmail,smtp,gotify,webhook} | GET, POST with name and backend fields                            | array / null                      | Mapping.Audit/Modify read; endpoint-write Mapping.Modify plus native network condition; source/local, live pending |
| /cluster/notifications/endpoints/{type}/{name}                  | GET, PUT with optional fields/digest/repeated delete keys, DELETE | config object / null              | Same native endpoint restrictions; source/local, live pending                                                      |
| /cluster/notifications/matchers and /matchers/{name}            | GET/POST; GET/PUT/DELETE; native legacy arrays or expression      | config arrays/object, null writes | Mapping.Audit/Modify reads, Mapping.Modify writes; source/local, live pending                                      |
| /cluster/notifications/targets                                  | GET                                                               | safe target summary array         | Mapping.Audit/Modify/Use; source/local, live pending                                                               |
| /cluster/notifications/targets/{name}/test                      | POST, no body                                                     | null; sends a real notification   | Mapping.Audit/Modify/Use; source/local, live pending                                                               |
| /cluster/notifications/matcher-fields                           | GET                                                               | field metadata array              | Native mapping permissions; source/local, live pending                                                             |

Arrays use repeated native form keys; secrets are sensitive writes. Expression
support uses upstream's cluster compatibility guard (pve-manager 9.2.26 threshold
in this revision); support on older releases is not fabricated. Native notification
backend validation is authoritative; acknowledgements never guarantee delivery.

## SDN Fabrics

Pinned pve-network 024540f0a61c90d4a39045c1ebbb3e5883a30e84,
`src/PVE/API2/Network/SDN/Fabrics{,/Fabric,/Node,/FabricNode}.pm` and
`src/PVE/Network/SDN/Fabrics.pm` provide the native schemas. Protocols in this
revision: openfabric, ospf, bgp, wireguard. Support is version-dependent; no older
PVE release is inferred from this current source.

| Endpoint                                        | Methods / contract                                                        | Privileges and semantics                                                              |
| ----------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| /cluster/sdn/fabrics/fabric                     | GET running/pending, POST id/protocol/native fields/digest/lock-token     | ACL-filtered SDN.Audit/Allocate read; SDN.Allocate on /sdn/fabrics create; array/null |
| /cluster/sdn/fabrics/fabric/{id}                | GET, PUT protocol/native fields/digest/lock-token/repeated delete, DELETE | SDN.Audit/Allocate read; SDN.Allocate on Fabric write; config/null                    |
| /cluster/sdn/fabrics/node                       | GET running/pending                                                       | ACL-filtered Fabric plus node privileges; array                                       |
| /cluster/sdn/fabrics/node/{fabric_id}           | GET running/pending, POST node_id/protocol/native fields                  | Fabric SDN.Allocate plus node Sys.Modify for writes; array/null                       |
| /cluster/sdn/fabrics/node/{fabric_id}/{node_id} | GET, PUT protocol/native fields/digest/lock-token/delete, DELETE          | Native Fabric and node privilege checks; config/null                                  |
| /cluster/sdn/fabrics/all                        | GET running/pending                                                       | ACL-filtered object with fabrics/nodes arrays                                         |

All writes are synchronous pending-config acknowledgements, never apply tasks.
Native existing sdn.apply remains explicit. VRF references require SDN.Use/Allocate
on the zone. Delete schemas omit digest/lock-token despite implementation references;
SDK does not fabricate those controls. Source/local verified; live routing pending.

Fleet history additionally verifies native `maxcpu` and `cpu` GAUGE, `memtotal`/
`memused` GAUGE and `netin`/`netout` DERIVE fields in pve-cluster
2a8bc69a99a399771d746d7a76e42ab3ff75cc0e `src/pmxcfs/status.c`, with corresponding
pvestatd writer fields in the pinned pve-manager source. Complete aligned AVERAGE
buckets can expose maxcpu-weighted CPU estimates and summed host memory; a product
of consolidated gauges is explicitly an estimate under changing within-bucket CPU
capacity. MAX peaks are never represented as simultaneous aggregate observations.

Declarative normalization verifies default keys in pinned qemu-server
`CPUConfig.pm` (cputype), `Agent.pm` (enabled), `Drive.pm` (file, volume alias),
pve-container `LXC/Config.pm` (volume), and unordered named property semantics in
pve-common `JSONSchema.pm::parse_property_string`. Disk `size` is explicitly
informational in the pinned QEMU schema. Pending delete codes 1 (graceful) and
2 (force) come from pve-guest-common 17c2695a747051d10641392c3608046046197d13,
`GuestHelpers.pm::config_with_pending_array`; no restart inference is fabricated.

## Feature-freeze catalog and routing contracts

Verified from pinned pve-network 1.6.15 revision
`024540f0a61c90d4a39045c1ebbb3e5883a30e84` (API2/Network/SDN/PrefixLists*,
RouteMaps*, Network/SDN/{PrefixLists,RouteMaps}.pm), manager 9.3.1
`e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3` (cluster resources), and storage
`3ac027fd9fcd8fdfe6bb3acb1e4b58e8cd1cfde8` (content/storage plugin schemas).
Local mocked contract tests pass; all live versions/interoperability await an
explicitly authorized environment. No support claim for older routing APIs.

| Public capability                        | HTTP/native path                                                 | Parameters, response and privileges                                                                                         |
| ---------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| templates.list/find                      | GET /cluster/resources?type=vm                                   | Existing aggregate response; template=1/true only; native ACL-filtered guests                                               |
| images.list                              | GET /nodes/{node}/storage and /{storage}/content                 | Optional content filter; existing byte-size/format metadata; Datastore.Audit/AllocateSpace as native permits                |
| prefixLists.list                         | GET /cluster/sdn/prefix-lists                                    | running/pending mutually exclusive, verbose metadata/digest; array; SDN.Audit/Allocate filtered                             |
| prefix list create/info/configure/delete | POST collection; GET/PUT/DELETE /{id}                            | entries[] compounds; null writes; digest on POST/PUT, not DELETE; lock-token; SDN.Allocate collection/item                  |
| prefix list entries                      | GET/POST /{id}/entries; GET/PUT/DELETE /{url_seq}                | seq 1..4294967295, prefix CIDR, le/ge prefix lengths; null writes; digest on PUT only; SDN.Audit reads, SDN.Allocate writes |
| routeMaps.list/info                      | GET /cluster/sdn/route-maps; /entries/{id}                       | list supports running only; id map identity; entry array; SDN.Audit/Allocate filtered                                       |
| route map entry mutations                | POST /route-maps/entries; PUT/DELETE /entries/{id}/entry/{order} | order 0..65535; repeated set/match compounds, action, call, exit-action; null; digest on POST/PUT only; SDN.Allocate        |

All policy changes affect native desired SDN configuration; apply and convergence
are separate. Reserved built-ins cannot be mutated. Native reference validation
remains authoritative; there is no SDK routing engine or shell fallback.

The same pinned `Controllers/{Plugin,BgpPlugin,EvpnPlugin}.pm` schemas verify
`route-map-in`/`route-map-out` for BGP/EVPN and `fabric` for EVPN, on existing
POST `/cluster/sdn/controllers` and PUT `/controllers/{id}`. Writes are synchronous
null acknowledgements; SDN.Allocate and native SDN.Use/Allocate references apply.
EVPN's native hook requires peers or a Fabric underlay, not both. Fabrics.pm
verifies redistribution `route-map` compounds and per-node interface `name`
compounds. Topology projects these literal references without inferring packet
reachability, peering state or arbitrary IP-to-node identities. Mocked contract
and graph regressions cover these fields; live convergence remains unverified.

`Controllers/IsisPlugin.pm` at the same network revision verifies type=isis,
node, isis-domain, isis-net and isis-ifaces, optional loopback on the existing
controller collection/item endpoints; there is no ASN field. NET format is two
hex digits, 3–9 dotted four-digit groups, then two hex digits (20–50 characters).
Interface format comes from pinned pve-common JSONSchema.pm. Existing SDN
controller allocation/audit privileges and synchronous null writes apply. Native
node/controller conflict and loopback constraints remain authoritative; no FRR
commands are executed by the SDK. Source-only support is not live peering evidence.

GET `/cluster/sdn/route-maps/entries` is verified in RouteMapEntries.pm at the
pinned network revision: running/pending (not verbose), array of full native
entries plus digest, ACL-filtered SDN.Audit/Allocate. Topology reuses this native
aggregate for policy relationships instead of issuing per-map configuration reads.
