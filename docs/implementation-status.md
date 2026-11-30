# Current implementation status

Version **0.1.3** is preserved. The local feature-freeze cycle closes the remaining
catalog, verified native routing, routing/storage topology and acceptance gaps.
See [requirement matrix](roadmap-next-checklist.md), [public API inventory](public-api-inventory.md)
and [feature-freeze report](feature-freeze-report.md) for current evidence.
No live infrastructure, publication or final production qualification is claimed.
All earlier checkpoint results below are historical; their outstanding local-work
lists are superseded by the current requirement matrix.

## Historical implementation checkpoints

> Current roadmap continuation: the owner advanced package metadata to **0.1.3**
> in d7b0ec0. See [M10–M18 tracking](roadmap-next-checklist.md) for current work.
> The earlier cycle results below remain historical evidence, not roadmap completion.

# Implementation status

The published package version remains **0.1.2**. M1–M8 precede this cycle.
M9/M9.1/M9.2 now include native access and tokens, comprehensive metrics,
read-only placement, typed LXC configuration/snapshots, HA rules/groups,
replication observations, certificate/ACME administration, hardware mappings
and passthrough, and explicit node administration.

The current local suite has 293 tests. Full final runtime/package verification is
being rerun independently on Node 24.13.0 and 26.13.1. See the
[requirement matrix](requirements-cycle.md) for evidence and limitations.
No authorized live cluster exists in this session; live infrastructure gates remain
pending. M10 is not declared complete. Three moderate documentation-tool audit
findings remain blocked by an incompatible patched minimatch API; runtime audit
has no mandatory dependency exposure.

The integration harness includes independently guarded disposable mutation
profiles and read-only observations. All live suites are disabled by default.
Benchmarks include local verified HTTPS, streaming uploads, task sharing, metrics
sampling, synthetic placement and sixty-second client lifecycle runs on both
runtimes. These establish reproducibility, not production certification.

TLS fingerprint enforcement remains deliberately unimplemented: custom CA trust
and explicit client-local verification opt-out are supported without silently
weakening hostname or certificate verification. Cluster creation/join/removal,
physical Ceph device preparation and host VFIO configuration require separate
reviewed procedures; no shell substitutes or implicit mutations are exposed.

## Historical verification checkpoints

The sections below preserve earlier evidence and test counts. They are not the
current implementation state; use the current requirement matrix and cycle
handoff for current acceptance results.

## Phase 5 and 6 completion checkpoints

Phase 5 checkpoint cc136ab passed all checks independently on Node 24.13.0 and
26.13.1 (120 tests) before Phase 6 implementation began. Later regression fixes
validate exec deadlines before remote submission and preserve ambiguous password
write outcomes. Exec uses repeated array keys and independently verified direct
response contracts; PVE-decoded output is never decoded twice.

Phase 5 includes typed information/capabilities, OS/hostname, network/filesystem/
disk/session/time/memory/vCPU reads, explicit readiness, literal guest argv, lazy
PID handles with bounded watch/wait, text/binary files and explicit administrative
operations. Guest IPs use node:net. No network install, shell interpolation,
implicit VM start or remote process termination is introduced.

Phase 6 includes five native zone types, BGP/EVPN controllers, cluster VNets,
IPv4/IPv6 subnets/DHCP/DNS/SNAT fields, native IPAM backends and IP/MAC mappings,
explicit pending/apply/reversion, node zone status, host Linux/OVS/bond/VLAN
networking and scoped datacenter/node/VM/VNet firewall resources. Shared groups,
aliases, IP sets, macros/references and pure rule snapshots are implemented.
Native scope/backend differences and same-zone subnet identities are preserved.
Existing QEMU NIC management integrates through bridge/VNet names without a
parallel interface API or automatic guest configuration.

The existing Cloud-Init ownership guard (10d3412) remains regression-tested:
masked native identity/network updates are rejected unless explicitly replacing
the relevant custom references; digests protect configuration writes and unrelated
snippet references/application ownership are preserved. No remote snippet is deleted.

The final Phase 6 matrix passes 158 tests on each supported runtime, including
all earlier tests, and all quality/package/audit gates below. Detailed public API
examples, decisions, native provenance, limitations and feature commit hashes are
in [the handoff](phase-5-6-handoff.md). No live integration or benchmark was run.

## Resolved Phase 3 findings

- VM configuration exposes CPU/cores/sockets, memory/ballooning, firmware/machine,
  boot, NUMA, agent, tags/startup and disk/interface maps. Missing values remain
  undefined; native property strings and unknown fields remain available through raw.
- wait() uses status-only I/O by default; watch() retains full events. Status,
  progress and full demands share one poller. Optional log failures cannot turn
  remote success into failure. Reliable prior evidence is explicitly marked
  retained, and null/no-evidence is distinct from malformed/explicitly unknown
  output. Phase changes, resets and terminal failures clear stale percentages.
- Monitoring capacities are configurable with bounded defaults; HTTP concurrency
  remains independently bounded. No scheduler, background polling or runtime
  dependency was introduced.
- JavaScript QEMU validation rejects invalid boot/device values without native
  TypeErrors and treats undefined optional properties as omitted. Required values
  remain required. npm license metadata now matches the existing MIT LICENSE.

## Cloud-Init functionality

- Lazy vm.cloudInit; native configure, getConfig, pending, generated user/network/
  meta dump, synchronous regeneration, and digest-guarded drive attachment/
  detachment. Unrelated disks are rejected by detachDrive. No start/reboot is
  automatic. Native POST preserves null-or-UPID semantics; PUT regeneration is void.
- Username/password, decoded SSH keys, DNS/search domains, IPv4/IPv6 CIDR/gateways,
  DHCP/SLAAC, multiple interfaces, native type/upgrade and all four cicustom families.
- Pure CloudInitBuilder with defensive snapshots/from/extend, deterministic
  list/map/conflict policies, structured directives and explicit native ownership.
- Packages/updates, commands, files/permissions, scripts/environment, trusted
  synchronous local file loading, complete opaque YAML and network/meta/vendor data.
  Scripts/files are encoded; an ordered fail-fast runner executes only in the guest.
- Generated JSON-compatible YAML and single-document MIME export. Arbitrary YAML
  is never parsed, modified or merged. Native identity is preserved in generated
  data or conflicting configuration is rejected; custom password migration is
  intentionally rejected.
- Existing snippets need no provider. New documents require explicit storage,
  an application-owned exclusive-write provider and user replacement consent.
  Unrelated cicustom families are preserved; uploads are sequential and protected
  by local cancellation/shutdown and subsequent native configuration digests.
  Partial errors contain safe completed references and stage, never provider causes.
  Cleanup is application-owned; no shared files are deleted automatically.
- Root and /cloud-init exports coexist with /qemu and /tasks, including native
  ESM/CommonJS class identity and declaration IntelliSense. Zero mandatory runtime
  dependencies were added.

## Verification

158 automated tests pass on Node.js 24.13.0 and 26.13.1. Both runtimes passed
typecheck/build, full tests, documentation guard, formatting, installed-tarball
JavaScript ESM/CommonJS and strict TypeScript ESM/CommonJS consumers, and
dependency audits (zero reported vulnerabilities). Reproducible npm installation
passed. Historical package checks excluded AGENTS.md and private files and checked
the then-private 0.1.0 metadata. Current checks require public 0.1.2 metadata.

Tests use injected native contracts and local HTTPS fixtures, including real
Cloud-Init form/key/password encoding, cancellation, malformed/null/UPID responses,
identity/network conflicts, builder snapshots/merges, scripts/argv/environment,
local file limits, opaque YAML/MIME, provider failures/partial references, shutdown
and task demand/retention. No live Proxmox or guest operation was executed.

examples/cloud-init.mjs and examples/vm-config.mjs were executed locally; neither
performs remote provisioning. Provisioning and deployment examples are in
cloud-init.md. The M1–M11 roadmap is in roadmap.md.

## Remaining verification gates and limitations

Pinned upstream contracts and privileges are in compatibility.md. Proxmox viewer
requests returned HTTP 403; the matching source schema was used. No PVE release,
storage backend, datasource or guest image is live-certified. The cloud-init
schema CLI and a reference YAML parser were unavailable locally; generated
structures have JSON/golden/MIME tests, not a claimed guest/schema validation pass.
Performance budgets remain unmeasured.

Opaque YAML merging/schema validation requires an external reviewed tool/parser;
none was added without approval. User-supplied complete documents remain the
application's validation responsibility. Local reads support bounded regular UTF-8
files and final-symlink rejection where O_NOFOLLOW exists; hot servers should
supply bounded asynchronous reads externally. Generated/base64/MIME expansion can
reduce usable input below the 256 KiB document/snapshot cap.

Providers must implement safe permissions, exclusive writes, storage capability,
migration visibility, bounded I/O/deadlines and signal handling. Unknown partial
uploads need reconciliation. Native Cloud-Init acceptance/regeneration is not
guest initialization, first-boot rerun, installed packages or guest agent readiness.
Password/custom-user-data combinations are rejected instead of silently losing
credentials. Unsupported native formats and arbitrary YAML are not fabricated.

Existing task log generation/reset/late-subscriber limits remain in tasks.md.
Foundation MFA/interactive SSO remain unimplemented. Phases 7 and 8 are approved
in order; Phase 9 and later implementation require further explicit approval.

AGENTS.md remains local, ignored, untracked and excluded from npm. Unrelated
.idea/ files were preserved. No push, publication, release, tag, production
operation or history rewrite occurred.

## Phase 5/6 hardening — complete

- Client-local guest PID generations coordinate concurrent status/wait/watch calls;
  bounded terminal retention requires explicit release. External consumers, guest
  restarts and PID identity limitations are documented; no guest kill is inferred.
- Convenience exec uses an overall validated deadline, including submission, with
  acknowledged PID evidence; independent spawn and process monitoring remain.
- Verified native guest CPU/disk/load statistics preserve units and optional data.
- Explicit native SDN lock acquisition/release/token-aware writes. No fabricated
  TTL, ownership lease or transaction guarantee; native expiry is not exposed.
- Explicit apply evidence reports parent/log attempts and current node SDN status.
  Worker outcomes remain unknown because native parent logs omit worker UPIDs.

## Phase 7 — complete with documented native limitations

- Cluster storage definitions with typed directory/LVM/LVM-Thin/ZFS/NFS/CIFS/RBD/
  CephFS/PBS/iSCSI settings, native digests and generated response preservation.
- Separate lazy node storage capacity, content filters, metadata and volume handles.
  Exact/approximate sizes remain distinct. Allocation returns a synchronous volume
  ID; explicit destruction preserves native task/null acknowledgement behavior.
- Ordered multipart upload through the existing HTTPS transport, backpressure,
  exact length checks, bounded file buffers and total limits. Native overwrite
  requires explicit acknowledgement. No snippet endpoint, SSH adapter or retries.
- Explicit native URL/template downloads with checksum validation and certificate
  verification. URLs and local paths remain trusted application inputs.
- VM/node vzdump, native cluster calendar jobs, protection/retention preferences,
  explicit nonbinding prune preview and destructive prune task. Pruning is disabled
  on new backups/jobs unless explicitly enabled; partial updates preserve policy.
- QEMU restoration with explicit target/overwrite and start/live-restore disabled.
- Source-verified per-guest backup and per-image PBS restore progress; native unit
  strings remain rounded evidence, not exact bytes or invented aggregate progress.
- Dedicated storage/backup/restore documentation, safe read-only and opt-in examples,
  package subpaths /storage and /backups; no mandatory runtime dependencies.

Independent Node 24.13.0 and 26.13.1 gates: reproducible npm ci --ignore-scripts,
typecheck, build, all 210 tests, docs guard, formatting, installed tarball ESM/CJS
and strict TS ESM/CJS consumers, export identity checks, and audits passed. Audits
reported zero vulnerabilities. Tests are mocks/local TLS, not live PVE/PBS/storage
or recovery verification. No performance benchmark or production claim is made.

Known native/verification limits: experimental/do-not-use storage copy has no
supported typed helper; arbitrary plugin fields remain raw access. No invented
standalone volume import, snippet upload, backup-job run/digest, PBS administration,
VMA/wget percentage parser or atomic upload no-clobber operation. Native list
responses remain bounded by HTTP limits and are not given fabricated pagination.

## Phase 8 — complete with documented native limitations

- Lazy requesting-node Ceph health/FSID/quorum/manager/PG/capacity/recovery metrics,
  preserving unknown fields and missing health. No invented history/rates/ETA.
- Native MON/MGR/MDS discovery, explicit create/remove and per-daemon lifecycle
  tasks; first-MON/MGR side effects and native permissions remain documented.
- Bounded typed CRUSH/OSD topology, OSD device/LVM metadata, explicit BlueStore
  creation, in/out/scrub/lifecycle and removal. Destructive cleanup is separate.
- Replicated/native EC pools, native PG/autoscaler settings and usage, explicit
  storage integration, guarded replica changes and pool destruction. Native EC
  registration and profile cleanup default off; no hidden multi-write repair.
- Explicit cluster flags and CephFS associations/create/delete with independently
  selected metadata/data-pool/storage cleanup. MDS resources remain separate.
- Developer-focused README, authentication guide, resource documentation and safe
  examples. Public /ceph export plus /storage and /backups; no new SDK dependencies.

Independent Node 24.13.0 and 26.13.1 clean installs passed typecheck/build,
all 246 tests, documentation guard/formatting, installed JavaScript and strict
TypeScript ESM/CommonJS consumers, export identity and README package-link checks.
Integrated TypeDoc generation succeeds with 12 reference warnings. Production
audits report zero vulnerabilities; full audits report three moderate development
findings in the owner-added TypeDoc/minimatch chain. This audit gate remains open;
see security.md. No live PVE/PBS/Ceph test or benchmark ran.

Phase 7 passed its independent 210-test checkpoint at 933d0d5 before Ceph began.
The original Phase 8 SDK-only snapshot had zero audit findings. Owner documentation
commits 75d8c6a/71cbe32 were then integrated, preserving the classic documentation
compiler while routing SDK checks through the native compiler alias. Further
staged generated documentation and unrelated .idea/ changes remain preserved.

Native limitations: no dedicated REST Ceph install task, speculative OSD reweight/
existing-class mutation, pool quota write, complete CRUSH/PG administration or
custom existing-pool CephFS creation. Native stale-minimum size updates are
rejected; safe-to-destroy is not atomic; native OSD create/delete retain the
root@pam default. Explicit initialization does not reconfigure existing global
settings or imply healthy quorum. Live deployment/recovery/guest/backend and
operational safety verification remains outstanding.

## Review boundary

Phases 7 and 8 and the README overhaul are ready for explicit review. This historical checkpoint predates the public release and current M9 authorization.
No push, publication, tag, release, production access, destructive live test or
history rewrite occurred. See phase-7-8-handoff.md for APIs, provenance, verification,
limitations and local commit hashes.

## API reference and GitBook maintenance

Resolve referenced public contracts through their package barrels; keep resource
composition scopes and task monitors internal to documentation without removing
constructors from JavaScript or declaration files. Generate every public package
subpath, fail on TypeDoc warnings, and regenerate complete GitBook navigation.
Validate local links, preserve authored guides and limit TypeDoc cleanup to
docs/api. Documentation CI generates read-only artifacts without bot commits.
Verified on Node 24.13.0 and 26.13.1: TypeDoc generation with zero errors and
zero warnings; typecheck/build; all 250 tests; authored-declaration documentation
guard; formatting; installed JavaScript and strict TypeScript ESM/CommonJS
consumers. Navigation covers all 378 pages other than SUMMARY.md (379 Markdown
files total), with local file and heading links checked. Repeated generation was
byte-identical and preserved authored guides. GitHub Actions/GitBook hosted runs
were not performed. Existing development-tool audit limitations remain unchanged;
no dependency or lockfile change was required.

## Historical M9 continuation checkpoint (superseded)

Implemented initial LXC provisioning/lifecycle, console descriptors, HA resource
policy/status and rule creation, replication jobs, and node/guest/storage RRD.
M9 remains incomplete: LXC typed compounds/snapshots and HA group/rule lifecycle
need further work. M9.1 access/tokens, advanced node administration, certificate
management and passthrough are still outstanding. PBS preparation is a documented
separate-package proposal. No claimed complete milestones or live certification.

M10 now has an opt-in read-only integration harness, local microbenchmarks and
all-export packed checks. Destructive integration scenarios and full architecture
review remain outstanding. Both Node 24.13.0 and 26.13.1 pass 260 local tests,
typecheck/build, JSDoc, formatting and packed consumers. Three moderate TypeDoc
chain advisories remain unresolved; no audit suppression or incompatible override.
