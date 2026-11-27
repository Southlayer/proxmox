# Phase 7/8 handoff

## Phase 7 checkpoint

Phase 5/6 findings are resolved in local commits: shared bounded guest process
results; overall exec deadlines; typed native CPU/disk/load statistics; explicit
SDN locking; parent/current-node SDN apply evidence without invented worker results.
External process consumers/clients, PID reuse/restart identity and unexposed SDN
lock ownership/expiry remain documented limitations, not fabricated guarantees.

Phase 7 implements separate cluster storage definitions and node availability/
content, volume allocation/attributes/protected destruction, bounded native uploads,
URL/appliance downloads, native VM/node backups, calendar schedules, retention and
explicit pruning, QEMU restore and evidence-based task progress. No new mandatory
runtime dependencies. New subpaths are /storage and /backups; root exports remain
compatible. All resource construction remains inert.

| Gate                                            | Node 24.13.0      | Node 26.13.1      |
| ----------------------------------------------- | ----------------- | ----------------- |
| npm ci --ignore-scripts                         | Passed            | Passed            |
| Typecheck/build                                 | Passed            | Passed            |
| Complete automated suite                        | 210 passed        | 210 passed        |
| Documentation/formatting                        | Passed            | Passed            |
| Installed tarball JavaScript ESM/CommonJS       | Passed            | Passed            |
| Strict TypeScript ESM/CommonJS                  | Passed            | Passed            |
| Export/class identity, package exclusion checks | Passed            | Passed            |
| npm audit                                       | 0 vulnerabilities | 0 vulnerabilities |

Contract sources/revisions and permissions are in [compatibility](compatibility.md).
Tests use mocks and local TLS only. No authorized live PVE, PBS, storage transfer,
backup integrity or recovery drill was performed. No benchmark was run. A native
successful task is not a backup recovery or physical-capacity certification.

Native unsupported/unverified scope: experimental storage copy, arbitrary plugin
options (raw escape hatch), generic volume import apart from existing QEMU import,
snippet uploads, direct run-existing-job/digests, independent PBS administration,
VMA/wget progress percentages, atomic no-clobber upload. Upload requires explicit
native overwrite acknowledgement. Backup creation defaults pruning off; restore
never starts guests and requires explicit overwrite. No cleanup or production
operation was run. Version remains private 0.1.0/MIT. AGENTS.md stays local,
ignored, untracked and excluded from packaging. Unrelated .idea/ is preserved.

Phase 7 checkpoint: 933d0d5. Ceph work began only after that commit and its
independent runtime gates.

## Phase 8 completion

Implemented lazy node.ceph access to distributed health/FSID/quorum/manager
availability, typed native capacity/PG/state/rate/recovery evidence, release
installability, explicit initialization, CRUSH map/rule reads and safety checks.
MON/MGR/MDS discovery/create/remove/lifecycle share a cohesive typed resource;
OSD topology is bounded and typed, with device/LVM metadata, BlueStore setup,
in/out/scrub/lifecycle and separately confirmed destruction/physical cleanup.
Replicated/EC pools, PG/autoscaler settings, explicit Proxmox storage integration,
cluster flags and native CephFS are implemented with independent cleanup controls.

The README is now a developer landing page: project identity, truthful badges,
private/unpublished local-package installation, safe quick start and actual VM,
Cloud-Init, Guest Agent, SDN, firewall, backup and Ceph examples; task monitoring,
intentional package imports, runtime boundaries, linked guides and contribution
checks. Authentication guidance and read-only Ceph examples were added. README
relative documentation links are checked against the real tarball contents.

### Public API examples

```ts
const storage = client.nodes.get("pve01").storage.get("backup");
const status = await storage.status();
const backups = await storage.content.list({ content: "backup", vmid: 103 });
const vm = client.nodes.get("pve01").qemu.get(103);
const backup = await vm.backup.create({
  storage: "backup",
  mode: "snapshot",
  compression: "zstd",
});
if (backup) {
  await backup.wait();
}
const restore = await client.nodes.get("pve01").qemu.restore({
  vmid: 205,
  archive: backupVolumeId,
  storage: "local-lvm",
  unique: true,
});
await restore.wait(); // Does not start the restored guest.
const ceph = client.nodes.get("pve01").ceph;
console.log((await ceph.status()).health);
const pools = await ceph.pools.list();
const osds = await ceph.osds.list();
```

These fragments explicitly request remote work; they were not run against real
infrastructure. Resource-specific safeguards/permissions are documented in
[storage](storage.md), [backups](backups.md), [restore](restore.md) and [Ceph](ceph.md).
Native backup no-task/null does not mean completed backup. Raw responses remain
available without pretending every operation has a task.

### Verification and environment

| Gate                                                 | Node 24.13.0        | Node 26.13.1        |
| ---------------------------------------------------- | ------------------- | ------------------- |
| npm ci --ignore-scripts                              | Passed              | Passed              |
| Typecheck/build                                      | Passed              | Passed              |
| Complete automated suite                             | 246 passed          | 246 passed          |
| Documentation/formatting                             | Passed              | Passed              |
| Installed tarball JavaScript ESM/CommonJS            | Passed              | Passed              |
| Strict TypeScript ESM/CommonJS                       | Passed              | Passed              |
| Export identity, README links and package exclusions | Passed              | Passed              |
| Production audit                                     | 0 vulnerabilities   | 0 vulnerabilities   |
| Full development audit                               | 3 moderate findings | 3 moderate findings |

Both runs used macOS ARM64. The existing Linux CI matrix remains configured;
no hosted GitHub Actions result is claimed. No performance benchmark was run.
No live PVE, PBS backup/restore, Ceph, guest compatibility or isolation/safety test
was performed. Authorized disposable integration and recovery drills remain gates.

**Integrated toolchain:** the initial SDK-only snapshot passed auditing with zero
findings. Concurrent documentation/toolchain work was subsequently committed by
the owner as 75d8c6a and 71cbe32. SDK build and consumer checks now use the existing
native TypeScript 7 alias; TypeDoc retains its compatible classic compiler alias.
Direct development versions are pinned without adding runtime dependencies.
Generated docs/api output is excluded from hand-formatting; navigation formatting
is normalized. Independent clean-install verification includes these integrated
tools. Documentation generation succeeds with 12 reference warnings.

The full audit now reports three moderate development-only findings in the
TypeDoc/minimatch chain; production auditing reports zero. See the security guide
for the advisory and rejected incompatible override. This outstanding audit gate
is not suppressed. Further owner-staged generated documentation and unrelated
.idea/ remain preserved outside SDK commits. Metadata stays private 0.1.0/MIT.

Intentional package entry points: root, /qemu, /cloud-init, /guest-agent, /sdn,
/firewall, /storage, /backups, /ceph and /tasks. Native ESM/CommonJS class identity
is tested; consumers require no TypeScript runtime. No wildcard/private exports.

### Contract provenance and decisions

- pve-storage 9.1.26: 3ac027fd9fcd8fdfe6bb3acb1e4b58e8cd1cfde8.
- pve-manager 9.3.1: e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3.
- qemu-server: 2f13e34784c5e0fee0df5d7e9669e732f57ef359.
- pve-guest-common: 17c2695a747051d10641392c3608046046197d13.
- pve-http-server: 3d0d58d940d42bce4e5a5020e1f1b776cc437ec5.
- pve-network 1.6.15: 024540f0a61c90d4a39045c1ebbb3e5883a30e84.
- proxmox-backup-qemu 2.0.4: c8ac375670d24d8b84778d3fe0f0ea574b67e9a3.
- Ceph v20.2.0: 69f84cc2651aa259a15bc192ddaabd3baba07489.
- Native root-default permission behavior: pve-access-control
  7596eb2310938e19cb64b61e1d0544f5eaeab264, RPCEnvironment.pm.

Endpoint/parameter/permission/response tables and exact files are in
[compatibility](compatibility.md). Official viewer access was unavailable; verified
pinned upstream contracts were used instead. No runtime schema dependency exists.
Storage definitions/node capacity/content and backups/jobs remain distinct;
Ceph requesting nodes are separate from distributed state. All reuse RawApi and
the existing task system, bounded transfer and cancellation ownership. No new
transport, scheduler, protocol engine, SSH service or plugin framework was added.

### Remaining native limitations and integration gates

No dedicated REST package-install task, unverified OSD reweight/existing-class
write, pool quota write, complete CRUSH/PG administration, custom existing-pool
CephFS creation, generic stable storage copy/import, snippet upload, standalone
PBS administration or guessed VMA/wget progress is exposed as a supported feature.
Native SDN apply evidence cannot correlate omitted worker UPIDs; lock tokens have
no exposed owner/TTL lease. Guest PID reuse/restarts/external clients remain
uncoordinated; terminal results are explicitly retained/released within a bound.

Native pool size updates retaining the existing minimum can skip restoring it
from a stale native snapshot; the SDK rejects affected combinations before
submission. Other replica reductions require explicit opt-in. There is no native
pool digest/atomicity guarantee, and safety observations are nonbinding. Native
OSD create/delete default to root@pam, not arbitrary privileged tokens. Upload
no-clobber is unavailable; overwrite is acknowledged explicitly. No automatic
pruning, storage cleanup, destructive device initialization, recovery suppression
or daemon restart occurs outside an explicit requested operation.

Validate targeted PVE/Ceph releases and permissions in an authorized disposable
lab, including large transfers, partial SDN deployment, guest restarts/PID reuse,
backup integrity/recovery, native storage backends, quorum failure scenarios and
Ceph device/pool/filesystem cleanup. Measurements require actual benchmarks.

### Local commits created

The following commits exclude unrelated concurrent documentation/toolchain work.
The final handoff-only commit is identified separately in the completion report.

```text
fee836d fix(guest-agent): coordinate process status observers
b1b9fdd fix(guest-agent): enforce overall execution deadlines
4b9396a feat(guest-agent): expose additional native statistics
e547f14 feat(sdn): support native configuration locking
070a4f2 feat(sdn): expose explicit apply verification evidence
d1d6812 feat(storage): implement cluster storage management
4598ea4 feat(storage): expose node capacity and volume resources
24d81c2 feat(storage): add bounded native content transfers
ae699b5 feat(backups): add native backup jobs and explicit retention
3fe047f fix(validation): align storage and backup identifier schemas
44b35d1 feat(restore): implement explicit native QEMU restoration
d27c213 fix(storage): require explicit upload overwrite acknowledgement
a90d53e feat(tasks): parse verified backup and restore progress
b2891f3 fix(storage): snapshot upload settings before file access
6e8c1dc refactor(storage): separate upload validation from file ownership
933d0d5 docs(storage): record verified Phase 7 checkpoint
4660673 feat(ceph): implement typed cluster health and status resources
3f82175 feat(ceph): implement explicit monitor and daemon management
00b0da3 feat(ceph): add explicit OSD and device management
4209d6a feat(ceph): expose explicit cluster flag management
2e67e26 feat(ceph): implement guarded native pool management
a902ba8 feat(ceph): implement native CephFS lifecycle resources
494b9bb fix(ceph): validate topology and normalize pool utilization
691d966 docs(readme): redesign developer-facing project documentation
e930e30 docs(project): record verified Phase 8 handoff
```

Pause after Phase 8. Phase 9 was not started; no push, publication, tag, release,
production access, destructive live operation or history rewrite occurred.
