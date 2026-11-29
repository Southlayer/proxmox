# M10–M18 requirement tracking

This cycle starts from owner commit d7b0ec0, package 0.1.3. The owner-selected
version is preserved. L = implemented/local checks; U = pinned source evidence;
A = awaiting live verification; N = not implemented; B = external blocker.
No live evidence is available. Family-level implementation never means all
requirements are complete. This roadmap cycle is **not complete**.

| Requirement                                                | Evidence                                                                                     | Remaining work                                                                                   |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| M10 architecture/lifecycle review                          | L existing review plus regression fixes                                                      | Full review of all additional roadmap features                                                   |
| M10 full dependency audit                                  | B three moderate dev-tool findings                                                           | Compatible TypeDoc/minimatch fix; no suppression                                                 |
| M10 integration harness                                    | L/A existing families plus read-only Fleet/capacity/topology profile                         | New-family disposable scenarios, actual authorized live runs                                     |
| M10 benchmarks                                             | L transport/tasks/metrics/placement and new local workload batches                           | Event subscription, extended workflow/Fleet/network stress profiles                              |
| M11 README/API/guides/contribution/security/release policy | L                                                                                            | Comprehensive practical examples and final release notes after remaining features                |
| M11 publishing/provenance configuration                    | L source workflow                                                                            | B owner-configured npm/GitHub trust/protection; no workflow execution authorized                 |
| M12 pools                                                  | L/U/A CRUD, nested IDs, guest/storage/network membership and ACL integration                 | Live version matrix                                                                              |
| M12 images/templates                                       | Existing primitive storage/template APIs                                                     | N unified typed discovery and metadata facade                                                    |
| M12 notifications                                          | N                                                                                            | Native schemas, targets/matchers/backends and credential tests                                   |
| M12 external metric destinations                           | N                                                                                            | Verified InfluxDB/Graphite configuration                                                         |
| M12 SDN fabrics/routing                                    | N extensions; existing SDN preserved                                                         | Pinned version-specific native contracts                                                         |
| M13 managed scalar diff                                    | L                                                                                            | Compound semantic normalization, selectable comparison views and missing evidence                |
| M13 digest plan/apply                                      | L/A QEMU/LXC identity/digest checks, immutable snapshots, single submission                  | Operation classification/dependencies, explicit removal planning, broader partial apply          |
| M14 basic provisioning                                     | L/A same-node QEMU template clone/config/start, LXC create/start                             | Disk/cloud-init/firewall/readiness stages, LXC clone builder and placement revalidation          |
| M14 stage execution                                        | L single-flight, checkpoints, failure/cancellation, no rollback/replay                       | Native task/progress checkpoint detail and verified continuation API                             |
| M14 guest recipes                                          | L reusable explicit callback stages; Guest Agent primitives retained                         | Typed recipe/OS/readiness workflow integration                                                   |
| M14 bulk                                                   | L bounded operations, partial outcomes, fail-fast/cancellation                               | Extended task/progress convenience and integration scenarios                                     |
| M15 registry/ownership/lifecycle                           | L inert register/configure/remove/get/list, owned close, cancellation/deadlines              | Additional registry race tests and complete public API review                                    |
| M15 qualified discovery                                    | L/A QEMU/LXC/nodes/storage and explicit qualified guest find                                 | N typed templates/networks/SDN/pools/tasks/capability discovery facades                          |
| M15 health/partial failures                                | L/A safe error codes, independent client TLS/auth, bounded concurrency                       | Additional live error-category verification                                                      |
| M15 metrics                                                | L capacity-derived weighted CPU/host/allocation totals                                       | N network observations, region breakdown and semantically valid history aggregation              |
| M15 placement                                              | L reused engine, exact regions, cluster exclusions, registered allow/denylists               | Broader cluster policy/explanation coverage                                                      |
| M16 capacity/simulation                                    | L weighted sums, shared storage dedup, greedy input-order simulated reservations             | N advanced preference/affinity/application eligibility and richer simulation output              |
| M17 events                                                 | L inferred aggregate status/discovery/missing/availability, bounds/cancellation/backpressure | N specialized config/Ceph/storage/HA/task/readiness/eligibility sources and single-client facade |
| M17 topology                                               | L observed cluster/node/resource graphs, traversal/filter/JSON, partial warnings             | N native disk/NIC/network/SDN/Ceph/HA/pool/mapping/replication relationship inventory            |
| M18 policies                                               | L stability/SemVer/deprecation/runtime/disclosure/migration/release checklist                | Full API qualification review; B authorized live/security/release qualification                  |

Native pool contracts use pinned manager/access-control source recorded in
compatibility.md. Other new workflow primitives compose existing verified native
resources; no new speculative endpoint was introduced. Not-implemented features
are not classified as unsupported merely because implementation is unfinished.
CLI, MCP, AI/web applications and independent PBS administration packages are
excluded from the official roadmap. PVE-side PBS integrations remain supported.
