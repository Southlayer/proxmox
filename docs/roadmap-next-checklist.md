> Continuation after 00ebef7: native notifications and Fabrics, expanded Fleet
> inventories/metrics/placement simulation, checkpoint reconciliation, detailed
> topology, specialized event sources and bulk task monitoring are now implemented
> with local regression coverage. The table below retains earlier planning context;
> use the following verified delta when assessing remaining work.
>
> Remaining local acceptance work includes unified image/template catalog facades,
> further native routing policy coverage, wider integration fixtures/benchmarks,
> exhaustive public-API review and final clean runtime/artifact verification.
> No complete M10–M18 milestone certification or live verification is claimed.

# M10–M18 requirement tracking

This cycle starts from owner commit d7b0ec0, package 0.1.3. The owner-selected
version is preserved. L = implemented/local checks; U = pinned source evidence;
A = awaiting live verification; N = not implemented; B = external blocker.
No live evidence is available. Family-level implementation never means all
requirements are complete. This roadmap cycle is **not complete**.

| Requirement                                                | Evidence                                                                                             | Remaining work                                                                          |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| M10 architecture/lifecycle review                          | L existing review plus regression fixes                                                              | Full review of all additional roadmap features                                          |
| M10 full dependency audit                                  | B three moderate dev-tool findings                                                                   | Compatible TypeDoc/minimatch fix; no suppression                                        |
| M10 integration harness                                    | L/A existing families plus read-only Fleet/capacity/topology profile                                 | New-family disposable scenarios, actual authorized live runs                            |
| M10 benchmarks                                             | L transport/tasks/metrics/placement and new local workload batches                                   | Event subscription, extended workflow/Fleet/network stress profiles                     |
| M11 README/API/guides/contribution/security/release policy | L                                                                                                    | Comprehensive practical examples and final release notes after remaining features       |
| M11 publishing/provenance configuration                    | L source workflow                                                                                    | B owner-configured npm/GitHub trust/protection; no workflow execution authorized        |
| M12 pools                                                  | L/U/A CRUD, nested IDs, guest/storage/network membership and ACL integration                         | Live version matrix                                                                     |
| M12 images/templates                                       | Existing primitive storage/template APIs                                                             | N unified typed discovery and metadata facade                                           |
| M12 notifications                                          | L/U/A Sendmail/SMTP/Gotify/Webhook endpoints, matcher lifecycle, target tests, secret-safe snapshots | Authorized live backend interoperability                                                |
| M12 external metric destinations                           | L/U/A InfluxDB/Graphite CRUD, enable/disable and native connection tests                             | Live exporter interoperability                                                          |
| M12 SDN fabrics/routing                                    | L/U/A native Fabric/node CRUD and views, four native protocols, lock/digest controls                 | Broader routing-policy inventory and live convergence                                   |
| M13 managed scalar diff                                    | L active/desired/pending views, compound normalization, explicit removal                             | Final regression/public API review                                                      |
| M13 digest plan/apply                                      | L/A digest/client identity, detailed outcomes, drift reconciliation, native operation limitations    | Live behavior and explicit disk-resize workflow verification                            |
| M14 basic provisioning                                     | L/A same-node QEMU template clone/config/start, LXC create/start                                     | Disk/cloud-init/firewall/readiness stages, LXC clone builder and placement revalidation |
| M14 stage execution                                        | L native task/PID checkpoints, read-only preflight and explicit verified continuation                | Expanded disposable fixtures and application reconciliation drills                      |
| M14 guest recipes                                          | L typed caller recipes, OS checks, literal argv, output ownership and PID cleanup                    | Authorized live guest installation tests                                                |
| M14 bulk                                                   | L client-bound concurrency, deadlines, task monitoring/reference retention, fail-fast                | Expanded benchmarks and live scenarios                                                  |
| M15 registry/ownership/lifecycle                           | L inert register/configure/remove/get/list, owned close, cancellation/deadlines                      | Additional registry race tests and complete public API review                           |
| M15 qualified discovery                                    | L/A QEMU/LXC/nodes/storage and explicit qualified guest find                                         | N typed templates/networks/SDN/pools/tasks/capability discovery facades                 |
| M15 health/partial failures                                | L/A safe error codes, independent client TLS/auth, bounded concurrency                               | Additional live error-category verification                                             |
| M15 metrics                                                | L/U/A region totals, qualified guest counters, native aligned weighted historical gauges             | Live timing/version verification                                                        |
| M15 placement                                              | L reused engine, exact regions, cluster exclusions, registered allow/denylists                       | Broader cluster policy/explanation coverage                                             |
| M16 capacity/simulation                                    | L weighted sums, shared storage dedup, greedy input-order simulated reservations                     | N advanced preference/affinity/application eligibility and richer simulation output     |
| M17 events                                                 | L specialized configuration/storage/Ceph/HA/task/readiness/placement scopes and failure retention    | Wider integration/benchmark coverage                                                    |
| M17 topology                                               | L/A explicit detailed native families, qualified references and impact provenance                    | Further routing/storage dependency enrichment and live graphs                           |
| M18 policies                                               | L stability/SemVer/deprecation/runtime/disclosure/migration/release checklist                        | Full API qualification review; B authorized live/security/release qualification         |

Native pool contracts use pinned manager/access-control source recorded in
compatibility.md. Other new workflow primitives compose existing verified native
resources; no new speculative endpoint was introduced. Not-implemented features
are not classified as unsupported merely because implementation is unfinished.
CLI, MCP, AI/web applications and independent PBS administration packages are
excluded from the official roadmap. PVE-side PBS integrations remain supported.
