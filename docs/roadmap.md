# Roadmap

Implementation and mocked/local contract verification do not certify a live
Proxmox release. Disposable integration gates remain pending where no authorized
cluster is available. Phases 7 and 8 are approved in order; Phase 9 still requires explicit review.

| Milestone | Scope                                                   | State                                                      |
| --------- | ------------------------------------------------------- | ---------------------------------------------------------- |
| M1        | Foundation                                              | Implemented; local transport/auth/package checks           |
| M2        | Cluster, Nodes and Tasks                                | Implemented; local contracts and shared monitoring         |
| M3        | QEMU/KVM                                                | Implemented; disposable lifecycle/storage tests pending    |
| M4        | Cloud-Init                                              | Implemented; guest initialization/schema CLI gates pending |
| M5        | QEMU Guest Agent                                        | Implemented; live guest verification pending               |
| M6        | SDN, Networking, Firewall and IPAM                      | Implemented; live topology/backend verification pending    |
| M7        | Storage, Backups and Restore                            | Implemented; Node 24/26 local gates passed                 |
| M8        | Ceph Management                                         | Approved next; implementation not started                  |
| M9        | LXC, Console, HA and Replication                        | Planned                                                    |
| M10       | Integration Testing, Benchmarks and Stabilization       | Planned; no performance claims yet                         |
| M11       | Documentation Website, API Reference and Public Release | Planned; publication needs explicit authorization          |
