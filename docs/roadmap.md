# Roadmap

Implementation and mocked/local contract verification do not certify a live
Proxmox release. Disposable integration gates remain pending where no authorized
cluster is available. Phases 7 and 8 are implemented with local verification; M9/M9.1/M10 are authorized and in progress.

| Milestone | Scope                                                   | State                                                                   |
| --------- | ------------------------------------------------------- | ----------------------------------------------------------------------- |
| M1        | Foundation                                              | Implemented; local transport/auth/package checks                        |
| M2        | Cluster, Nodes and Tasks                                | Implemented; local contracts and shared monitoring                      |
| M3        | QEMU/KVM                                                | Implemented; disposable lifecycle/storage tests pending                 |
| M4        | Cloud-Init                                              | Implemented; guest initialization/schema CLI gates pending              |
| M5        | QEMU Guest Agent                                        | Implemented; live guest verification pending                            |
| M6        | SDN, Networking, Firewall and IPAM                      | Implemented; live topology/backend verification pending                 |
| M7        | Storage, Backups and Restore                            | Implemented; Node 24/26 local gates passed                              |
| M8        | Ceph Management                                         | Implemented; Node 24/26 local gates passed                              |
| M9        | LXC, Console, HA and Replication                        | In progress; partial local coverage                                     |
| M10       | Integration Testing, Benchmarks and Stabilization       | In progress; read-only harness and local benchmarks                     |
| M11       | Documentation Website, API Reference and Public Release | Initial public release complete; further releases require authorization |

M9.1 includes accepted TLS policy, initial historical metrics and PBS preparation.
Access/tokens, advanced nodes, certificate administration and passthrough remain
outstanding. M9 and M10 completion gates have not been met.
