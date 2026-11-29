# Roadmap

Implementation and mocked/local contract verification do not certify a live
Proxmox release. Disposable integration gates remain pending where no authorized
cluster is available. Phases 7 and 8 are implemented with local verification; M9/M9.1/M10 are authorized and in progress.

| Milestone | Scope                                     | State                                                           |
| --------- | ----------------------------------------- | --------------------------------------------------------------- |
| M1        | Foundation                                | Implemented; local transport/auth/package checks                |
| M2        | Cluster, Nodes and Tasks                  | Implemented; local contracts and shared monitoring              |
| M3        | QEMU/KVM                                  | Implemented; disposable lifecycle/storage tests pending         |
| M4        | Cloud-Init                                | Implemented; guest initialization/schema CLI gates pending      |
| M5        | QEMU Guest Agent                          | Implemented; live guest verification pending                    |
| M6        | SDN, Networking, Firewall and IPAM        | Implemented; live topology/backend verification pending         |
| M7        | Storage, Backups and Restore              | Implemented; Node 24/26 local gates passed                      |
| M8        | Ceph Management                           | Implemented; Node 24/26 local gates passed                      |
| M9        | LXC, Console, HA and Replication          | Local/source verification; live pending                         |
| M9.1      | Advanced Infrastructure and Metrics       | Local/source verification; live pending                         |
| M9.2      | Placement and Capacity Planning           | Implemented locally; real backend verification pending          |
| M10       | Testing, Benchmarks and Stabilization     | In progress; live and audit gates pending                       |
| M11       | Documentation and Release Engineering     | In progress                                                     |
| M12       | Extended Native Infrastructure Management | Existing subsets; extensions pending                            |
| M13       | Declarative Infrastructure                | Planned in current cycle                                        |
| M14       | Provisioning and Bulk Operations          | In progress                                                     |
| M15       | Multi-Cluster Fleet Management            | In progress                                                     |
| M16       | Advanced Placement and Fleet Capacity     | Existing single-cluster engine; extensions pending              |
| M17       | Infrastructure Events and Topology        | Planned in current cycle                                        |
| M18       | Stable API and 1.0 Release Readiness      | Policies pending; live qualification and authorization required |

All listed SDK capabilities remain modules of the primary package. CLI, MCP,
AI integrations, web applications and independent PBS administration packages are
outside the PVEKit roadmap. Existing PVE-side PBS storage/backup/restore stays in
scope. Historical PBS architecture proposals do not authorize package creation.
See [current cycle tracking](roadmap-next-checklist.md).
