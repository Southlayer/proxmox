# Implementation status

Phase 4 is in progress. The package stays private at 0.1.0.

## Phase 4 plan

1. Expand typed VM configuration responses; normalize optional QEMU inputs.
2. Make shared task polling demand-driven, isolate log failures and retain safe progress evidence.
3. Align package metadata with the existing MIT license.
4. Add verified native Cloud-Init, a pure builder, bounded local files and explicit snippet deployment.
5. Verify Node 24/26, installed consumers, security boundaries and documentation.

Arbitrary YAML will remain opaque and cannot be merged with generated user-data
without a reviewed external parser. No runtime dependency is planned. Custom
user-data replacement must explicitly preserve identity or reject conflicting
native identity fields. No authorized live integration cluster is available.

## Completed functionality

- Foundation: client-owned verified TLS, token/password/ticket authentication,
  typed errors, runtime validation, cancellation, bounded transport and raw API.
- Infrastructure: typed cluster/node status and discovery, VMID checks, strict
  UPIDs, serializable references, task history/logs and explicit remote cancellation.
- Monitoring: shared sequential polling, bounded observers, independent
  cancellation/deadlines, incremental logs/terminal drain and extension parsers.
- QEMU: lazy node collections/VM handles, fresh cluster-wide VM lookup, node lists,
  create, clone, template conversion, migration and deletion, plus all seven power
  operations. Operations returning UPIDs reuse the same client task registry.
- Config: current/desired/pending reads, null-or-UPID POST updates, digests,
  selective pending reversion and field removal; no automatic reboot.
- Builder: typed CPU/RAM/balloon/NUMA/firmware/machine/boot/disk/NIC/agent/tags/
  startup config, explicit native scalar escape hatch, reusable presets and
  defensive snapshots. Pool placement is a verified creation/clone option.
- Disks: attach, detach, explicit destructive remove, additive/absolute grow-only
  resize, storage move and remote import-from. Attach/import/NIC add use a vacant
  desired slot and digest guard; no unsafe overwrite fallback.
- NICs and snapshots: complete NIC add/update/remove, snapshot tree/config reads,
  creation, rollback and deletion. Native hotplug and RAM rollback behavior is
  documented rather than hidden.
- Progress: opt-in QEMU clone/disk-copy/import/migration parsers. Reliable
  per-volume phasePercent is separate from aggregate percent; migration
  retransmission and multi-volume totals remain unknown.
- Packaging: root, /tasks and /qemu exports, JavaScript ESM/CommonJS class identity
  and strict TypeScript consumers. No mandatory runtime dependencies were added.

## Verification

75 automated tests pass on Node.js 24.13.0 and 26.13.1. Tests use injected mock
contracts and local HTTPS fixtures, including actual form encoding, custom CA/
hostname enforcement, shutdown, task sharing, cancellation, malformed responses,
configuration snapshots, units, native compounds, destructive-operation choices
and source-derived progress evidence.

Both runtimes passed typecheck, build, complete tests, documentation guard,
formatting and fresh installed-tarball JavaScript ESM/CommonJS and strict
TypeScript ESM/CommonJS consumers, including /qemu imports/types/class identity.
Reproducible npm installation and dependency audits passed with zero reported
vulnerabilities. Package inspection excludes AGENTS.md and private files.

Runnable examples: examples/qemu.mjs only reads explicitly configured deployment
state; examples/vm-config.mjs builds configuration entirely locally. The latter
was executed locally. No example contacted a live cluster during verification.

## Contract provenance and limitations

Exact revisions, endpoint/response/permission tables and parser sources are in
compatibility.md. QEMU authority is qemu-server revision
2f13e34784c5e0fee0df5d7e9669e732f57ef359 (a development schema with PVE 9.2-era
behavior). Official API viewer/admin pages returned HTTP 403. There is no
live-certified PVE version, storage backend or migration configuration.

Disposable VM lifecycle, storage, snapshot and migration integration gates are
**not verified**: no authorized integration cluster was available. Local tests
do not establish production compatibility. Performance budgets were not measured.
Typed options intentionally cover a deliberate subset; native config/raw access
remain available. CPU/machine/storage support is server-dependent. Imports are
remote PVE paths/volumes, not host uploads. Absolute remote paths are trusted
application input. NIC updates replace entire fields. VM handles can stale after
migration, and discovery remains ACL-filtered.

Aggregate progress and ETAs are unknown unless reliable evidence exists. Existing
task log generation/reset/late-subscriber limits remain documented in tasks.md.
MFA/interactive SSO remain unimplemented. Storage administration, LXC, Cloud-Init,
guest execution, SDN, backups and advanced resource families remain later phases.

AGENTS.md remains locally available, ignored, untracked and excluded from npm.
Unrelated .idea/ content was preserved. No push, publication, tag, remote operation
or history rewrite occurred. Phase 4 requires explicit review approval.
