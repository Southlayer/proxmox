# Contract provenance

Inspected 2026-11-27. Official API viewer and administration pages returned 403.
Contracts were read from Proxmox's upstream GitHub mirrors at exact revisions:

- pve-manager `e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3`, `PVE/API2.pm`.
- pve-access-control `7596eb2310938e19cb64b61e1d0544f5eaeab264`,
  `src/PVE/API2/AccessControl.pm`.

These pin schema revisions, not a tested PVE release. No live PVE version is
certified. Response encoding and auth transport still require live verification.

| API              | Endpoint            | Result                  | Permission                      | Test status                  |
| ---------------- | ------------------- | ----------------------- | ------------------------------- | ---------------------------- |
| version          | GET /version        | synchronous object      | authenticated user              | mocked                       |
| password/renewal | POST /access/ticket | synchronous credentials | valid credentials, no API token | mocked                       |
| raw              | caller-selected     | unknown native data     | endpoint-dependent              | partial local contract tests |

Cluster, nodes, tasks, QEMU, LXC, storage, Cloud-Init, guest agent, SDN,
firewall, backups, access management, console, metrics, HA and replication are
deferred. Their coverage tables will be added with verified implementations.

Runtime targets: Node 24 and 26 LTS. Foundation hardening checks and installed
tarball ESM/CommonJS/strict-TS consumers passed locally on Node 24.13.0 and
26.13.1. The CI matrix includes both targets. No subpath placeholder exports.
