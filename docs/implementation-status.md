# Implementation status

Phases 5 and 6 are approved and in progress, in that order. Phase 5 must complete
all runtime checks and its committed checkpoint before Phase 6 starts. Phase 7
remains paused. The package remains private at 0.1.0 under
the repository's existing MIT license.

## Approved work plan

Cloud-Init ownership guard committed as 10d3412. Phase 5 implementation now
includes typed information, explicit readiness, direct PID process execution and
monitoring, bounded text/binary files and explicit administration. Native array
encoding is additive; process output is not Base64-decoded twice. Guest IP fields
use node:net validation. No dependency, network installation or implicit polling.

Phase 5 checkpoint cc136ab passed all checks independently on Node 24/26 (120 tests).
Live Proxmox/guest integration and benchmarks remain unavailable, not passed.
Phase 6 follows with verified SDN/IPAM, host networking and scoped firewall slices.
Phase 7 remains unapproved.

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

120 automated tests pass on Node.js 24.13.0 and 26.13.1. Both runtimes passed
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
Foundation MFA/interactive SSO remain unimplemented. Phases 5 and 6 are approved; later roadmap
resources require explicit approval.

AGENTS.md remains local, ignored, untracked and excluded from npm. Unrelated
.idea/ files were preserved. No push, publication, release, tag, production
operation or history rewrite occurred.

Phase 6 SDN slice: five zone types, BGP/EVPN controllers, cluster VNets,
IPv4/IPv6 subnets/DHCP ranges, backend CRUD, native IP/MAC mappings, explicit
pending/apply/revert and node zone status are implemented with mock contracts.
Host networking and scoped firewall are the next independent slices. No live
cluster was contacted. Existing QEMU NIC integration requires no duplicate API.

Host networking slice implemented: lazy node.network, typed discovery/config,
shared pending metadata, Linux/OVS/bond/VLAN configuration, explicit apply task and
pending reversion. No native digest exists; writer coordination is documented.
Scoped firewall remains the next slice. Live host-network tests are not authorized.

Scoped firewall slice implemented: lazy datacenter/node/VM/VNet rules/options,
explicit reorder/enablement, shared groups, aliases, IP sets, macros/references and
pure rule snapshots. Native scope/backend differences are validated/documented.
Guest exec deadlines are validated before submission, and malformed password
responses retain unknown outcomes. SDN handles require actual stored subnet IDs.
The complete Phase 6 runtime matrix is the remaining milestone checkpoint.
