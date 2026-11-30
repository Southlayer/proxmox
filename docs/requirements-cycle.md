> Historical M9–M10 checkpoint. The current version is 0.1.3; Fleet and later
> roadmap features are implemented. Use [current requirement matrix](roadmap-next-checklist.md)
> and [feature-freeze report](feature-freeze-report.md) for acceptance, rather than
> the superseded outstanding-work statements below.

# Implementation cycle requirement evidence

L = implemented and locally verified; U = verified against pinned upstream
contracts; A = implemented awaiting live verification; B = external blocker;
D = evaluated and deliberately outside supported native subset. No requirement
has live verification evidence in this session. See compatibility.md for endpoint,
permission, parameter, response and revision details. Family coverage does not
claim every native endpoint or every PVE version.

| Requirement                                                                 | Evidence | Boundary / outstanding acceptance                                                  |
| --------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- |
| LXC discovery/create/template/clone                                         | L/U/A    | Native templates/restore archives; dedicated disposable IDs                        |
| LXC CPU/memory/swap/rootfs/mount/network/DNS/features/startup               | L/U/A    | Typed validated compounds; native escape strings preserved                         |
| LXC current/desired/pending/revert                                          | L/U/A    | No automatic restart or reconciliation                                             |
| LXC lifecycle/migrate/delete/template                                       | L/U/A    | Native tasks; no QEMU Guest Agent equivalents                                      |
| LXC resize/snapshots/rollback/backup/restore/firewall/console/metrics       | L/U/A    | Backend restrictions remain native; no RAM snapshots                               |
| QEMU VNC/noVNC/serial/SPICE, LXC/node terminals                             | L/U/A    | Sensitive descriptors; caller-owned authenticated protocol transport               |
| Console authentication/tickets/cleanup                                      | L/U/A    | Local close drops references; remote worker/socket lifecycle explicit              |
| HA discovery/registration/desired/current/status                            | L/U/A    | Acknowledgement does not establish convergence                                     |
| HA groups/rules/affinity/anti-affinity/maintenance/relocation               | L/U/A    | Version migration restrictions retained; no SDK scheduler                          |
| Replication CRUD/schedule/targets/rates/status/manual sync                  | L/U/A    | Native ZFS/backend restrictions; not Ceph or HA                                    |
| TLS defaults/CA/opt-out/conflicts/isolation/streaming                       | L/U      | Local HTTPS failure and hostname tests; caller-owned console trust separate        |
| Fingerprint enforcement                                                     | D        | Optional investigation completed; no extra trust API invented                      |
| Users/groups/membership/roles/privileges/ACL/permissions                    | L/U/A    | Explicit native authorization; no automatic grants                                 |
| Realms/passwords                                                            | L/U/A    | Verified LDAP/AD/OpenID subset; interactive SSO remains external                   |
| Tokens CRUD/expiration/separation/permissions/secrets                       | L/U/A    | One-time secret wrapper; no persistence                                            |
| Certificate metadata/chain/custom install/remove                            | L/U/A    | Parsing does not establish trust; management connectivity risk                     |
| ACME accounts/configuration/order/renew                                     | L/U/A    | External ACME/DNS/account prerequisites; no live issuance                          |
| PCI/USB/mediated discovery/mappings/QEMU/GPU/removal                        | L/U/A    | No kernel/VFIO/driver changes; node/HA/migration restrictions                      |
| Membership/quorum/cluster configuration                                     | L/U/A    | Read-only Corosync observations                                                    |
| Hardware/CPU/memory/capabilities/services/time/DNS                          | L/U/A    | Explicit privileged writes; no host shell execution                                |
| Logs/journal/packages/repositories/subscription/power                       | L/U/A    | Bounded gzip JSON; power requires explicit confirmation                            |
| Cluster creation/join/removal                                               | D        | Evaluated separately; disruptive prerequisites not certified by local wrappers     |
| PBS SDK preparation                                                         | L        | Separate proposal covering datastore/namespace/jobs/auth/tasks/metrics/restore     |
| VM current metrics/raw/provenance/per-device/PSI                            | L/U/A    | Optional native fields; no invented guest measurements                             |
| VM history/timeframes/consolidation/gaps/units                              | L/U/A    | Native rates preserved; chronological output                                       |
| Metrics watcher/rates/resets/restarts/migration/CPU mean                    | L        | Monotonic elapsed time; demand-driven; bounded baseline; no implicit retry         |
| Metrics cancellation/return/shutdown/nonoverlap                             | L        | Deterministic tests; independent watchers preserve consumer timing                 |
| Node/container/cluster metrics                                              | L/U/A    | Resource-specific normalization; ACL-filtered cluster snapshot                     |
| Placement capacity/provider/storage/shared/reservations                     | L/U/A    | Snapshot only; no atomic remote reservation; unknown backend evidence fails closed |
| Placement constraints/policies/thin provisioning/overcommit                 | L        | Conservative defaults; unavailable evidence rejects required capabilities          |
| Placement ranking/custom/weighted/bin-pack/spread/ties                      | L        | Hard constraints precede deterministic ranking                                     |
| Placement reasons/partial/stale/empty/cluster identity                      | L        | Provider supports future Fleet; registry not implemented                           |
| Fleet aggregation/region/exclusion integration                              | L design | M15 planned; no current cross-cluster orchestration claim                          |
| Architecture/security/lifecycle review                                      | L        | Targeted regression fixes; no production certification                             |
| Local unit/contracts/builders/serialization/auth/TLS/tasks/transfers/errors | L        | Full runtime matrix rerun recorded in handoff                                      |
| Integration harness all native families                                     | L/A      | Guard tests local; actual live scenarios unexecuted                                |
| Benchmarks local/network/stream/tasks/metrics/placement/lifecycle           | L        | Workstation measurements; external Proxmox latency excluded                        |
| Documentation-tool advisory                                                 | B        | Three moderate dev-only findings; patched minimatch breaks TypeDoc API             |
| Packed ESM/CommonJS/TypeScript/subpaths/version/artifact                    | L        | Independent consumers; no runtime dependencies; version 0.1.2                      |
| Live infrastructure certification/failure drills                            | B        | Requires explicit authorized disposable environment and credentials                |

No remote write was submitted during implementation. No package publication,
release tag, push, production access or automatic infrastructure rollback occurred.
