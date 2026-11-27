# Implementation status

Phase 3: QEMU/KVM Management is in progress. The package remains private at 0.1.0.

## Phase 3 plan

1. Typed lazy QEMU discovery, VM lifecycle and configuration contracts.
2. Pure configuration builder, unit helpers and authoritative compound serializers.
3. Explicit disk/interface management and snapshots using the existing task system.
4. Evidence-based QEMU progress parsers, package consumers and complete quality checks.

Slices 1–3 are implemented: lazy VM discovery/lifecycle/config access, pure
configuration builder, disk operations, NIC management and snapshots. Operation
parsers now expose reliable transfer phase percentages without inventing aggregate
clone/migration progress. 72 mock/local tests pass
on Node 24; final dual-runtime/package verification follows the remaining slices.

Source authority: qemu-server revision `2f13e34784c5e0fee0df5d7e9669e732f57ef359`.
Official API viewer and administration pages again returned HTTP 403. Live
disposable-VM lifecycle, storage and migration tests are unavailable; no live
compatibility claim will be made. No runtime dependency is planned.

## Completed APIs

- Cluster: typed version, quorum/member status, ACL-filtered resources, QEMU/LXC
  discovery, fresh guest lookup, next VMID and native availability assertion.
  Availability is a point-in-time check, not an atomic reservation.
- Nodes: lazy collection and synchronous handles, discovery entries, explicit
  host status, CPU model/core/socket/thread information, native uptime and
  utilization units. Additional kernel/boot/rootfs/load/swap data remains raw.
- Tasks: strict UPIDs (including nine-digit process-start fields), serializable
  references, native status/result/exit evidence, recent cluster history,
  filtered/paginated node history, bounded logs and explicit remote cancellation.
- Monitoring: lazy async iterators and wait, one shared sequential poller per
  active client/UPID, independent deadlines/abort/return, terminal log drain,
  duplicate suppression, observable truncation/reset, finite transient GET
  retries, bounded queues and subscriber capacity, and serial optional callbacks.
- Progress: extensible pure evidence parsers; percentages remain null by default.
  Invalid parsers degrade to unknown, and failed tasks cannot report success.
- Package: root and /tasks exports, native ESM/CommonJS class identity, strict
  TypeScript consumers, bundled IntelliSense, barrel indexes and zero mandatory
  runtime dependencies. No dependency was added during Phase 2.

## Verification

56 automated tests use mocked transport data and local HTTPS fixtures, including
UPID contracts, zero/false/absent fields, malformed responses, lazy handles,
pagination, references, terminal outcomes, concurrent observers, independent
deadlines, callback cancellation, queue overflow, finite retries and cursor reset
when truncation races with terminal log pagination.

Final verification covers Node 24.13.0 and 26.13.1: typecheck, build, all tests,
documentation guard, formatting, installed tarball JavaScript ESM/CommonJS and
strict TypeScript ESM/CommonJS consumers, /tasks import/class identity and lazy
resource construction. Reproducible npm installation, dependency audit and pack
inspection were also run. No live PVE integration or performance benchmark is
claimed.

## Contracts and remaining limitations

Exact upstream revisions, endpoints, permissions and response semantics are
recorded in compatibility.md. API viewer/admin pages returned 403; pinned
Proxmox upstream source was used. No PVE release or storage backend is certified
through live tests.

Discovery is ACL-filtered and migration can stale a saved node snapshot.
Hardware access covers CPU metadata/status, not PCI or disk management.
Cluster task history is recent and upstream-filtered; node history provides
native filters. DELETE acceptance does not prove task termination or a cancelled
state. Unknown/unavailable task evidence is never reported as success.

Task log APIs have no generation identifier. Rotation with an unchanged first
line and no observed total decrease cannot be proven; native placeholder text
can collide with a genuine first line. Data-only injected transports lack native
totals. Late observers receive current status/future lines, not historical replay.
See tasks.md for limits, reset, overflow, callback and parser behavior.

No bundled operation-specific percentage claims exist until their log contracts
and phase semantics are verified. MFA response/interactive SSO remain foundation
limitations. QEMU/LXC provisioning, storage, Cloud-Init, guest execution, SDN,
backups and advanced operations remain later phases.

AGENTS.md remains local and ignored, is not tracked or packaged, and was not
modified. No production operation, package publication, push or release occurred.
