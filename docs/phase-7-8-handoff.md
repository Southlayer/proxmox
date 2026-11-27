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

Phase 8 implementation and the final README overhaul follow this committed
checkpoint. Phase 9 is not approved.
