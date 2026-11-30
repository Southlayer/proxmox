> Historical research only. Separate PBS SDK development is excluded from the
> official PVEKit roadmap. No package creation or publication is authorized.
> Existing PVE-side PBS storage, backup and restore remain supported.

# Separate Proxmox Backup SDK proposal

Status: architecture proposal only. No package was created or published.
Research date: 2026-11-29. The official documentation identifies PBS 4.2.14-1.
Endpoint-level implementation must pin the corresponding Rust API schemas first;
this proposal is not a claim of implemented endpoint coverage.

## Product boundary

Use a separate `@southlayer/proxmox-backup` package and independent `BackupClient`,
with no mandatory dependency on the PVE SDK. Preserve PVE-side PBS storage,
vzdump and QEMU/LXC restore integration here; PBS administration belongs there.
Do not imply that a successful PVE task certifies backup integrity or recovery.

PBS token authentication uses `PBSAPIToken` and a colon between identity and
secret, unlike the PVE token header. Its realm/privilege model is separate, and
new tokens need explicit permissions. Secrets are shown once. See official
[user management](https://pbs.proxmox.com/docs/user-management.html).
The documented client defaults to port 8007 and addresses namespaces separately
from datastore identity. Native backup/archive protocols are a different problem
from administration REST calls. See
[backup client usage](https://pbs.proxmox.com/docs/backup-client.html).

## Proposed modules and sequencing

| Phase | Modules and deliverables                                                   | Acceptance gate                                                                                         |
| ----- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| B1    | Owned HTTPS transport, PBS authentication, raw API, errors, version, tasks | Pinned schemas; local TLS/auth/cancellation tests; packed Node 24/26 consumers                          |
| B2    | Datastore discovery/configuration, namespaces, backup groups and snapshots | Permissions/ownership and namespace boundary contracts; disposable datastore tests                      |
| B3    | Explicit garbage collection, prune and verification jobs                   | Preserve native task vs acknowledgement semantics; recovery/integrity drill                             |
| B4    | Remotes and synchronization jobs                                           | Explicit source/target namespace and credential ownership; partial-failure reconciliation               |
| B5    | Users/tokens/ACLs and task history/logs                                    | Least-privilege matrix and safe one-time secrets; no automatic grants                                   |
| B6    | Restore integration guides and release stabilization                       | PVE-side restore interoperability; no claimed archive decoder/backup protocol without separate research |

Proposed handles: `client.datastores.get(name).namespaces`, `.groups`, `.snapshots`,
`.garbageCollection`, plus `client.jobs.prune`, `.verify`, `.sync`, `client.remotes`,
`client.access` and `client.tasks`. These are design candidates, not exported APIs.
Every destructive operation needs explicit scope and intent; retention defaults
must never silently remove snapshots. Expose namespace depth, ownership, protection,
job locks and native evidence rather than inventing uniform semantics.

## Reuse without coupling

Evaluate extracting only endpoint-independent primitives: deadline composition,
bounded stream consumption, private owned HTTPS pools, scalar encoding, safe error
metadata and demand-driven observer queues. Keep authentication, endpoint roots,
permission rules, UPID parsing and resource response parsers product-specific until
verified compatible. Prefer a small internal shared source workspace over making
PBS import PVE private paths or duplicating class identities in public consumers.
Do not split packages solely for speculative reuse; first prove two concrete users.

Require independent lockfile/package gates, zero mandatory runtime dependencies,
explicit exports, no import-time I/O, no scheduler or telemetry, and separate
release authorization. Official [API viewer](https://pbs.proxmox.com/docs/api-viewer/index.html)
is the discovery starting point; implementation needs exact source provenance,
parameter/response/permission tables and live disposable recovery verification.

## Metrics and shared primitives

PBS datastore capacity, task/job observations and native historical metrics require
PBS-specific normalization and pinned Rust schemas. Preserve timestamp units,
missing values and datastore/namespace identities; PVE VM counters must not be
reused as PBS measurements. Reuse the concepts of bounded counter deltas,
monotonic sampling, cancellation, provenance and caller-owned capacity providers.
Initially duplicate no published transport package: extract a small internal shared
library only after both clients demonstrate stable identical requirements. Keep
PBS authentication, permissions, backup protocol and resource schemas independent.
