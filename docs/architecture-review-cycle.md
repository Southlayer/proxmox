# M10 architecture review evidence

Scope: existing M1–M8 resources, authentication, owned transport, task/guest-process
watchers, transfer streams and newly implemented native resource families.
This is a source/local regression review, not a live infrastructure certification.

| Concern                 | Review result / regression evidence                                                                                                       |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Public APIs and exports | Root/subpath declarations and native ESM/CommonJS class identity checked from packed artifact; existing methods retained                  |
| Serialization           | Shared native option validation and compound serializers reused; role create/update schema split; LDAP AD-only options rejected           |
| Native responses        | Journal gzip JSON explicitly bounded before and after decompression; envelope mode unchanged elsewhere                                    |
| Metrics                 | Host/guest/allocated memory separate; unavailable observations retained; native historical rates not double differentiated                |
| Capacity                | Storage content capability required; allocated volume inventory deduplicated; unknown thin provisioning fails closed                      |
| HA semantics            | Native disable=false update omission corrected via explicit deletion; acknowledgement never implies convergence                           |
| Cancellation            | Transport timeout includes body/stream consumption; watchers terminate locally without implicit remote cancellation                       |
| Resource ownership      | Per-client TLS and agents; caller-owned console sockets; iterator return aborts pending local timer/read                                  |
| Bounded state           | Task subscriptions bounded and released; metrics keep one baseline; capacity provider uses four workers; benchmark memory samples bounded |
| Write outcomes          | No automatic replay, implicit deletion rollback or infrastructure repair; malformed submitted responses preserve unknown outcome          |
| Sensitive data          | One-time token secret wrapper; console inspection/JSON redaction; no automatic certificate/key logging                                    |
| Disruptive operations   | Node power requires confirmation; certificate/service/HA writes explicit; no arbitrary host shell wrapper                                 |

Local regressions exercise resets, restarts, identity changes, missing/invalid
measurements, stopped VMs, irregular monotonic sampling, request failures,
shutdown, early iteration termination, no overlap, TLS isolation/hostname
mismatch, stream cleanup, task failure and packed consumer workflows.

Remaining evidence gates: authorized live migration/failover, host/kernel/backend
compatibility, authentic console protocol interoperability, certificate replacement
and failure/recovery drills. Documentation-tool advisories remain an external
compatibility blocker, documented without suppressing the audit gate.

The final topology contract regression exposed an Array.map callback arity leak:
node storage list parsing received the item index as its optional ID override.
The shared response-array boundary now invokes each parser with exactly one
argument, preserving native storage names for discovery, capacity and topology.
A multi-storage regression verifies the identities independently of topology.

## Feature-freeze public and operational review

The 28 explicit package entry points are inventoried from the TypeScript compiler
API; private fields are excluded. A separately compiled 4161ef6 tree retained all
357 runtime export occurrences and 1428 prototype members in the current build.
This presence check complements strict installed consumer workflows and source
review; it does not claim every semantic behavior can be proven equivalent.
Root/subpath identities and actual declaration files are tested in independent
ESM/CommonJS/TypeScript consumers. Existing native resource methods remain.

Reviewed Fleet registry snapshots, owned/caller-owned close, exact region matching,
partial error envelopes, concurrency, exclusions and reused placement engine;
application reservations, greedy simulation and hard-constraint precedence;
plan identity/digest/single-submission guards; provisioning preflight/checkpoint/
reconciliation boundaries; bulk native task outcomes; inferred event backpressure,
scoped outage retention and bounded baselines; graph deep snapshots/reference
provenance/impact traversal. Existing targeted regressions exercise these paths.
No public any shortcuts, global TLS mutation, implicit scheduler or write retry
were introduced. Advanced native endpoint permissions and version limitations
remain source-pinned, not inferred from similar endpoints.

Routing now preserves different top-level versus per-map native views and rejects
unsupported delete digests. Null mutation acknowledgements are checked without
attaching response payloads to errors. Storage graph references never copy secret
backend settings and never merge an external Ceph pool solely by its name.
Default-disabled integration profiles cover the added read surfaces; actual live
routing, certificates, consoles, failure recovery and production behavior remain
outside local certification. The package artifact rejects private-key contents,
certificate/key files, fixtures and IDE files in addition to checking every export.
