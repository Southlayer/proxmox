> Historical checkpoint. Superseded by [current evidence](requirements-cycle.md)
> and [implementation status](implementation-status.md); outstanding lists below
> describe the earlier checkpoint, not current implementation coverage.

# M9 / M9.1 / M10 implementation checkpoint

This report supersedes the initial TLS-only checkpoint. None of these milestones
is complete. The implementation remains partial despite passing local gates.

## Implemented and locally verified

| Area                          | New API                                                                                                                                                 | Limits                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| TLS (previous accepted slice) | tls.ca, tls.rejectUnauthorized                                                                                                                          | Fingerprint trust deferred; caller-owned transport owns trust                                            |
| LXC                           | client.lxc.list/find; node.lxc.list/get/create; Container lifecycle, configuration, pending, clone, template, migrate, resize, delete; LXCConfigBuilder | Snapshot wrappers, typed mount/network compounds and comprehensive typed response catalogs outstanding   |
| Consoles                      | guest/node.console; QEMU vnc/terminal/spice; LXC/node terminal; ConsoleSession                                                                          | Descriptors only; caller owns authenticated WebSocket, terminal/RFB protocol and cleanup                 |
| HA                            | client.ha.resources CRUD, migrate/relocate; status; maintenance; rules.list/create                                                                      | Legacy groups and complete rule lifecycle outstanding; no convergence guarantee                          |
| Replication                   | client.replication list/create/get; job info/configure/enable/disable/status/scheduleNow/delete                                                         | Native backend support; target immutable; target-volume removal explicitly selected                      |
| Metrics                       | node/VM/container/storage.metrics.rrd                                                                                                                   | Native numeric fields/gaps retained; no cross-resource usage normalization                               |
| M10                           | Opt-in read-only harness; local benchmarks; all-subpath installed consumer checks                                                                       | Mutating integration profiles, full architecture review and network/long-duration benchmarks outstanding |
| PBS preparation               | Separate SDK architecture proposal and phased roadmap                                                                                                   | No implementation/package creation/publication                                                           |

Exports added: /lxc, /console, /ha, /replication, /metrics, with root types and
classes where intentional. All new resource construction is inert. Native task,
synchronous null, orchestration acknowledgement and scheduled execution remain
distinct. No new dependency, retries, global TLS mutation, scheduler or telemetry.

## Contract evidence

New LXC source pin: pve-container 44a1c931b6e66ce55b75e49b0daf0028d8426e88.
New HA source pin: pve-ha-manager c86bca477f4e10763c470526ca33f8e2d656593b.
Other operations reuse existing pve-manager/qemu-server/pve-storage/
pve-guest-common pins. Exact paths, methods, results, privileges and source files
are recorded in compatibility.md. Source verification is not live compatibility
certification. PVE point-release availability can differ, especially HA rules.

## Verification

macOS 27.0.0 ARM64, Apple M4:

| Gate                                          | Node 24.13.0 | Node 26.13.1 |
| --------------------------------------------- | ------------ | ------------ |
| Typecheck/build                               | Pass         | Pass         |
| Unit/local contract suite                     | 260 pass     | 260 pass     |
| JSDoc check                                   | Pass         | Pass         |
| Installed ESM/CommonJS consumers              | Pass         | Pass         |
| Strict TypeScript consumers and every subpath | Pass         | Pass         |
| Local benchmark execution                     | Pass         | Pass         |

Documentation generation/link validation and formatting pass. Reproducible
installation, audit and dry-run package inspection were executed. The full audit
still reports three moderate development-only TypeDoc/minimatch findings. The
latest TypeDoc release remains 0.28.20; its range does not include patched
minimatch 11. The incompatible matchOne override remains excluded. No suppression,
forced downgrade or security-check reduction is used. Runtime dependencies remain
empty. Pack checks exclude tests, IDE files, logs, agent instructions and PEM files.

Integration harness without authorization: one skipped test, zero live tests run.
No production/disposable infrastructure was contacted. These skips are not counted
in the 260 passing local tests. No console interoperability, failover, recovery,
backup integrity, storage-backend or privileged-access certification is claimed.

## Benchmark results

See benchmarks.md for measured median/P95/P99 and methodology on both runtimes.
Cases cover handles, builders, native serialization, JSON parsing, client lifecycle
and injected concurrent dispatch. Each runtime completed 1600 injected requests
without errors. End-of-run active resources reported PipeWrap only. Heap snapshots
are GC/JIT-sensitive and do not establish absence of leaks. No network throughput,
connection reuse, streaming, task-polling or long-duration claim is made.

## Security and compatibility

Replication deletion preserves target volumes by default, while still requesting
native local snapshot cleanup. Console descriptors hide tickets/passwords from
JSON and inspection; explicit snapshots and SPICE output remain sensitive. Node
terminal access is privileged and requires independent tenant authorization.
LXC creation disables force/start/HA registration; deletion requires destruction
intent. Native permissions, storage checks and version constraints remain final.

Existing version 0.1.2 and its package-test assertion are preserved. Package JSON
formatting was normalized without changing that version. No intentional breaking
API change in this continuation; the previous TLS slice rejects previously ignored
trust options with injected transports. A future 0.2.0 is recommended only after
remaining feature/verification gates, not as a ready-to-publish release now.

## Outstanding implementation and external gates

Remaining code work is not blocked by credentials: comprehensive LXC wrappers,
HA group/rule lifecycle, access/users/groups/roles/ACLs/realms/tokens, advanced
cluster/node administration, certificate/ACME administration, passthrough/mappings,
full SDK architecture review, mutating lab profiles, streaming/network/task/long-run
benchmarks and complete milestone handoffs still require implementation.

Live verification requires an explicitly authorized disposable environment and
credentials. It must use isolated pools/IDs/storage, ownership markers and explicit
cleanup manifests. No automatic rollback or arbitrary production-resource deletion
is acceptable. Package release, tags, pushes and publication remain unauthorized.

## Local commits in this continuation

- 0db5777 feat(lxc): add native container provisioning and lifecycle
- 65d198e feat(console): expose credential-safe native connection descriptors
- 8265826 feat(replication): add explicit native job management
- 86db367 feat(ha): expose native resource policies and observations
- ee5c56d feat(metrics): add explicit native historical RRD reads
- 28214bc test(integration): add opt-in read-only disposable lab harness
- d744b8e perf(benchmarks): add reproducible local SDK measurements
- d60335c test(package): verify every public subpath in packed consumers
- ac014af fix(console): preserve ambiguous proxy creation outcomes

The documentation checkpoint commit is reported at handoff. IDE-specific .idea/
files remain untracked and excluded from commits. No live access, push, tag,
publication, history rewrite or destructive infrastructure operation occurred.
