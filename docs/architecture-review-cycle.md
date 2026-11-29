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
