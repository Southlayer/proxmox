# Roadmap

Local implementation through M17 has passed the feature-freeze acceptance matrix.
This is not live infrastructure or production certification. M10 retains live and
audit gates; M18 awaits explicit release qualification.

| Milestone | Scope                                     | State                                                            |
| --------- | ----------------------------------------- | ---------------------------------------------------------------- |
| M1        | Foundation                                | Implemented; local transport/auth/package checks                 |
| M2        | Cluster, Nodes and Tasks                  | Implemented; local contracts and shared monitoring               |
| M3        | QEMU/KVM                                  | Implemented; disposable lifecycle/storage tests pending          |
| M4        | Cloud-Init                                | Implemented; live guest initialization/schema validation pending |
| M5        | QEMU Guest Agent                          | Implemented; live guest verification pending                     |
| M6        | SDN, Networking, Firewall and IPAM        | Implemented; live topology/backend verification pending          |
| M7        | Storage, Backups and Restore              | Implemented; Node 24/26 local gates passed                       |
| M8        | Ceph Management                           | Implemented; Node 24/26 local gates passed                       |
| M9        | LXC, Console, HA and Replication          | Local/source verification; live pending                          |
| M9.1      | Advanced Infrastructure and Metrics       | Local/source verification; live pending                          |
| M9.2      | Placement and Capacity Planning           | Implemented locally; real backend verification pending           |
| M10       | Testing, Benchmarks and Stabilization     | Local acceptance passed; live/audit gates pending                |
| M11       | Documentation and Release Engineering     | Implemented and locally verified; live pending                   |
| M12       | Extended Native Infrastructure Management | Implemented locally/source-verified; live pending                |
| M13       | Declarative Infrastructure                | Implemented and locally verified                                 |
| M14       | Provisioning and Bulk Operations          | Implemented and locally verified; live pending                   |
| M15       | Multi-Cluster Fleet Management            | Implemented and locally verified; live pending                   |
| M16       | Advanced Placement and Fleet Capacity     | Implemented including qualified Fleet simulation                 |
| M17       | Infrastructure Events and Topology        | Implemented and locally verified                                 |
| M18       | Stable API and 1.0 Release Readiness      | Policies/review implemented; live/release qualification pending  |

All listed SDK capabilities remain modules of the primary package. CLI, MCP,
AI integrations, web applications and independent PBS administration packages are
outside the PVEKit roadmap. Existing PVE-side PBS storage/backup/restore stays in
scope. Historical PBS architecture proposals do not authorize package creation.
See [current cycle tracking](roadmap-next-checklist.md).
