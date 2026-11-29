# Roadmap

Implementation and mocked/local contract verification do not certify a live
Proxmox release. Disposable integration gates remain pending where no authorized
cluster is available. Phases 7 and 8 are implemented with local verification; M9/M9.1/M10 are authorized and in progress.

| Milestone | Scope                                                        | State                                                                             |
| --------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| M1        | Foundation                                                   | Implemented; local transport/auth/package checks                                  |
| M2        | Cluster, Nodes and Tasks                                     | Implemented; local contracts and shared monitoring                                |
| M3        | QEMU/KVM                                                     | Implemented; disposable lifecycle/storage tests pending                           |
| M4        | Cloud-Init                                                   | Implemented; guest initialization/schema CLI gates pending                        |
| M5        | QEMU Guest Agent                                             | Implemented; live guest verification pending                                      |
| M6        | SDN, Networking, Firewall and IPAM                           | Implemented; live topology/backend verification pending                           |
| M7        | Storage, Backups and Restore                                 | Implemented; Node 24/26 local gates passed                                        |
| M8        | Ceph Management                                              | Implemented; Node 24/26 local gates passed                                        |
| M9        | Virtualization and Availability                              | Local implementation and pinned contracts; live gates pending                     |
| M9.1      | Advanced Infrastructure Management and Comprehensive Metrics | Local implementation and pinned contracts; live gates pending                     |
| M9.2      | Placement Engine and Capacity Planning                       | Read-only single-cluster engine; local verification                               |
| M10       | Integration Testing, Benchmarks and Stabilization            | Local gates in progress; live authorization and documentation advisory unresolved |
| M11       | Documentation and Release Engineering                        | Initial public release completed; next release requires authorization             |
| M12       | Extended Native Infrastructure Management                    | Planned                                                                           |
| M13       | Declarative Infrastructure                                   | Planned                                                                           |
| M14       | Provisioning and Bulk Operations                             | Planned                                                                           |
| M15       | Fleet and Cross-Cluster Placement                            | Planned                                                                           |
| M16       | Advanced Placement Policies                                  | Planned                                                                           |
| M17       | Infrastructure Events and Topology                           | Planned                                                                           |
| M18       | CLI                                                          | Planned separate package                                                          |
| M19       | MCP Server                                                   | Planned separate package                                                          |
| M20       | Separate PBS SDK                                             | Architecture proposal; no package created                                         |
| M21       | Stable 1.0 Release                                           | Planned; requires completed acceptance gates                                      |

Fleet, placement, metrics, declarative infrastructure, provisioning, events and topology
remain modules of the primary SDK. Future Fleet uses `/fleet`, cluster-qualified
identities, independent authentication/TLS, bounded concurrency and partial results.
Optional application-defined region/location metadata must never become a fixed
geographic naming scheme. Explicit region selection excludes missing metadata;
request settings cannot relax registered exclusions. See [placement](placement.md)
for the capacity-provider and metrics aggregation integration contract.
