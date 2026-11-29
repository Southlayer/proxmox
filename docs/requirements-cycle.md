# Outstanding implementation cycle checklist

Evidence categories: L = implemented/local verification; U = pinned upstream
contract; V = live verification; P = remaining implementation. No V evidence is
available; no live access is authorized. Partial families never imply completion.

| Requirement                 | Starting evidence                        | Remaining acceptance work                                      |
| --------------------------- | ---------------------------------------- | -------------------------------------------------------------- |
| M9 LXC                      | L/U initial provisioning and lifecycle   | Typed compounds, snapshots, full config/status and tests       |
| M9 consoles                 | L/U descriptors                          | Failure/lifecycle/proxy integration contracts and harness      |
| M9 HA                       | L/U initial resource/rule requests       | Groups, complete rule lifecycle, observations/tests            |
| M9 replication              | L/U                                      | Typed status/error/sync evidence and integration scenarios     |
| M9.1 TLS                    | L/U                                      | Transfer/isolation regression review; fingerprint decision     |
| M9.1 access/tokens          | P                                        | Native CRUD, permissions, realms, one-time secrets, tests      |
| M9.1 comprehensive metrics  | P; existing RRD L/U                      | Current/history/watch, provenance, rates, lifecycle tests      |
| M9.2 placement              | P                                        | Provider, hard constraints, policies, ranking, snapshots/tests |
| M9.1 certificates/ACME      | P                                        | Verified contracts, explicit mutations and tests               |
| M9.1 passthrough            | P                                        | Discovery/mappings/QEMU serialization, tests                   |
| M9.1 advanced nodes/cluster | P                                        | Native administration contracts, guarded mutations/tests       |
| PBS preparation             | L proposal                               | Add metrics/reuse details and review against scope             |
| M10 architecture review     | P; local defect fixes                    | Entire SDK contract/cancellation/type/security review          |
| M10 integration harness     | L read-only opt-in                       | Controlled mutation fixtures and all-family scenarios          |
| M10 benchmarks              | L local subset                           | Network/stream/task/metrics/placement/long-run cases           |
| M10 audit                   | Three known dev-only moderate advisories | Compatible resolution or documented current evidence           |
| Package/runtime/docs        | L Node 24/26 prior checkpoint            | Re-run all gates against final code; exact export consumers    |

The implementation plan follows the user's order: access, metrics, placement,
remaining native infrastructure families, comprehensive review and final gates.
Version stays 0.1.2. No publication, credentials, production access or IDE files
belong in implementation commits. Requirement statuses are updated as evidence
is obtained; unavailable live verification does not block independent local work.
