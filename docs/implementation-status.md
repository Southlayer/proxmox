# Implementation status

Phases 5 and 6 are approved and in progress, in that order. Phase 5 must complete
all runtime checks and its committed checkpoint before Phase 6 starts. Phase 7
remains paused. The package remains private at 0.1.0 under
the repository's existing MIT license.

## Approved work plan

Cloud-Init ownership guard committed as 10d3412. Initial lazy Guest Agent
information slice is implemented with mock contracts. Phase 5 remains in progress:
readiness/process monitoring, files, administration and the milestone checkpoint
are still required. Phase 6 has not started.

The information slice has 104 passing tests on Node 24/26, including the existing
suite. Typecheck/build, documentation, formatting, installed tarball consumers and
audits pass. This is a slice checkpoint, not the Phase 5 completion checkpoint.

1. Guard native Cloud-Init writes against existing custom ownership with digest-protected explicit replacement.
2. Phase 5: lazy verified Guest Agent reads, explicit readiness/process polling, bounded files and administration.
3. Verify/commit the Phase 5 checkpoint on Node 24/26 before any networking implementation.
4. Phase 6: pinned released SDN, IPAM, host networking and scoped firewall slices; explicit shared apply only.
5. Verify/commit Phase 6 and pause before Phase 7. No runtime dependencies or live infrastructure access planned.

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

99 automated tests pass on Node.js 24.13.0 and 26.13.1. Both runtimes passed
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
Foundation MFA/interactive SSO remain unimplemented. Phase 5 and later roadmap
resources require explicit approval.

AGENTS.md remains local, ignored, untracked and excluded from npm. Unrelated
.idea/ files were preserved. No push, publication, release, tag, production
operation or history rewrite occurred.
