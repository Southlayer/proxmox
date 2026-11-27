# Implementation status

Phases 5 and 6 are implemented. Phases 7 and 8 are approved and in progress;
Phase 9 is not approved. The package remains private at 0.1.0
under MIT with zero mandatory runtime dependencies.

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
passed. Package checks exclude AGENTS.md and private files and assert private
version 0.1.0 with MIT metadata.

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
Foundation MFA/interactive SSO remain unimplemented. Phase 7 and later roadmap
resources require explicit approval.

AGENTS.md remains local, ignored, untracked and excluded from npm. Unrelated
.idea/ files were preserved. No push, publication, release, tag, production
operation or history rewrite occurred.

## Approved Phase 7/8 implementation plan

1. Coordinate native reaping guest process reads and bounded terminal retention;
   enforce an overall exec deadline and add verified CPU/disk/load statistics.
2. Verify native SDN token lock lifecycle and expose explicit apply evidence.
3. Phase 7 vertical slices: cluster storage definitions, node status/content,
   verified volume/transfer operations, backup jobs/retention and QEMU restore.
4. Independently verify Node 24/26, package consumers and audits; commit the
   Phase 7 checkpoint before any Ceph implementation.
5. Phase 8: native Ceph health, daemons, OSDs, pools/topology, flags and CephFS.
6. Rewrite README around verified developer workflows and local installation;
   finish full runtime gates, handoff and local commits; pause before Phase 9.

Zero mandatory runtime dependencies remain the default. Large uploads require
bounded streaming through the existing transport; no second HTTP stack, SSH
fallback, automatic destructive actions or live infrastructure access is planned.

Phase 7 in progress: cluster storage definitions implemented with backend-specific
validation, optional digest guards and preservation of native generated responses.
Verified against pinned pve-storage sources and mocked contracts; node capacity,
content transfer, backups and restore remain in progress. No live storage access.

Node-local storage status/content and explicit volume allocation, attributes and
protected deletion are now implemented with mock regressions. Synchronous volume
IDs and optional task deletion outcomes remain distinct. Experimental upstream
storage copying is deliberately unavailable through the typed API; QEMU disk move
and import-from remain the verified alternatives. Transfer/backups/restore pending.

Verified native upload, URL download and appliance catalogue/download contracts
are implemented. Uploads use bounded streaming through the existing owned HTTPS
transport, with total file limits, checksum pairing, cancellation and no retries.
No snippet upload or experimental storage copy helper is fabricated. Tests include
mock contracts and local TLS streaming; no live uploads or benchmark claims.

Native VM/node backup submissions, cluster backup schedules, retention/protection
preferences and explicit native prune preview/destruction implemented with mocked
contracts. New backup/job creation defaults native pruning off; existing schedules
preserve their removal setting on partial updates. Native OK/no-task remains null,
not fabricated completion. Restore and verified progress parsers remain pending.

QEMU restore now submits the verified archive branch of the existing native
create endpoint, with explicit target VMID/storage, overwrite opt-in and no guest
start/live restore. Contract/cancellation/malformed-response tests are mocked;
live recovery validation and LXC restoration remain separate gates/phases.

Verified backup/PBS restore/import/download progress parsers implemented with
source-derived fixtures. Exact bytes and rounded native unit/rate strings remain
separate; no aggregate percentage, ETA, wget or unsupported VMA/copy parser is
invented. All 209 current local/mock tests pass on Node 24; independent milestone
Node 24/26 installation/package/audit gates are next, before any Ceph work.
