> Historical 0.1.2 handoff. The owner-selected current version is 0.1.3.
> See [feature-freeze report](feature-freeze-report.md) and the
> [current matrix](roadmap-next-checklist.md) for later implementation and verification.

# M9, M9.1, M9.2 and M10 handoff

## Outcome and evidence

The implementation adds native access/tokens/realms, comprehensive resource
metrics, read-only placement, typed LXC configuration and snapshots, HA rule/group
lifecycle, replication observations, certificate/ACME administration, native hardware
mappings/passthrough and explicit advanced node operations. Existing resource APIs,
ESM/native CommonJS identity and package version **0.1.2** remain intact.
No mandatory runtime dependencies were introduced. No publication, tag, push or
live infrastructure operation occurred. Suggested next feature release: **0.2.0**,
subject to owner authorization and outstanding verification; version was not bumped.

See the [requirement matrix](requirements-cycle.md) for family-level evidence,
[compatibility](compatibility.md) for pinned endpoint contracts and permissions,
[review](architecture-review-cycle.md) for architecture/security findings,
[metrics](metrics.md) and [placement](placement.md) for public API examples.
New intentional subpaths include access, metrics, placement, certificates and
hardware; existing lxc/console/ha/replication and M1–M8 entry points remain usable.

## Verification

| Gate                                             | Node 24.13.0            | Node 26.13.1            |
| ------------------------------------------------ | ----------------------- | ----------------------- |
| Clean npm ci --ignore-scripts                    | Passed                  | Passed                  |
| Strict typecheck and production build            | Passed                  | Passed                  |
| Local automated suite                            | 293 passed              | 293 passed              |
| Formatting and JSDoc/link checks                 | Passed                  | Passed                  |
| API reference generation                         | Shared generated output | Passed                  |
| Packed ESM/CommonJS/TypeScript/subpath consumers | Passed                  | Passed                  |
| Artifact dry run and metadata                    | Passed                  | Passed                  |
| Runtime audit                                    | Zero vulnerabilities    | Zero vulnerabilities    |
| Full development audit                           | Three moderate findings | Three moderate findings |

The independent installed consumers compile current/history/watch, placement,
access roles/realms, LXC snapshots, hardware and Cloud-Init workflows. Artifact
inspection rejects private keys/certificates, fixtures, tests, IDE files and secrets;
release metadata stays public 0.1.2. Local authorization/configuration tests pass;
three live suites are skipped with integration explicitly disabled.

Benchmarks cover SDK-local overhead, bounded concurrent requests, verified local
HTTPS reuse, storage streaming, shared task polling, independent metrics watchers,
normalization/counter deltas and synthetic placement (10–10000 nodes). Sustained
client lifecycle runs lasted sixty seconds per runtime. See [methodology and
results](benchmarks.md); no production throughput or leak-free guarantee is made.

## Milestone acceptance and blockers

M9 and M9.1 native supported subsets are implemented and locally/source verified;
mandatory disposable live interoperability is pending. M9.2 provides tested local
single-cluster planning, with real capacity/backend verification pending. M10 local
stabilization is implemented, but M10 is **not complete**: live integration and the
full audit gate remain unresolved. No live tests are reported as passed.

The three moderate findings belong to the development documentation chain
(TypeDoc/Markdown plugin/minimatch), not mandatory runtime code. Patched minimatch
11.x removes TypeDoc's required matchOne API; an override was rejected after
breaking generation. No compatible stable toolchain resolution was established;
checks and audit visibility remain enabled. See [security](security.md).

Additional boundaries: authenticated console descriptors require caller-owned
protocol/socket/TLS handling; no embedded browser application is provided. Guest
memory is unavailable unless native balloon observations support it; no commands
are run inside guests. Placement snapshots are not reservations, and missing
capability evidence fails closed. Unknown storage thickness needs explicit caller
policy/provider evidence. Host VFIO/kernel configuration, cluster membership
mutation and destructive physical storage preparation are not hidden operations.
Certificate replacement/issuance needs authorized management connectivity and
external ACME prerequisites. Fingerprint enforcement is not exported.

The separate [PBS proposal](pbs-sdk-proposal.md) covers authentication, datastore
and namespace models, backups, prune/GC/verify/sync jobs, permissions, tasks,
metrics and PVE restore interoperability. No PBS package was created. Fleet remains
planned in M15 within the primary SDK, reusing capacity providers and resource
metrics rather than duplicating algorithms; CLI/MCP/PBS remain separate packages.

## Focused local implementation commits

```text
4fbb696 feat(access): add native users roles ACLs and token administration
707f1bf feat(metrics): add typed VM observations history and sampling
3396876 feat(placement): add read-only capacity policies and explainable ranking
fa96f45 feat(certificates): add explicit custom certificate and ACME lifecycle
59c2ec3 feat(ha): complete legacy group and affinity rule lifecycle
5841266 feat(hardware): add native discovery mappings and QEMU passthrough
ce30408 feat(transport): support bounded native gzip JSON downloads
da9c03d feat(nodes): add explicit native host administration and observations
5b22b1b feat(access): add verified realm management and privilege discovery
d36b6f4 feat(lxc): add typed devices configuration states and snapshots
53bc3b6 feat(metrics): add resource-specific node container and cluster observations
c89fe37 fix(access): reject AD-only fields for LDAP realms
691272d fix(placement): validate request shapes before collecting capacity
6c9ba6f fix(access): distinguish role creation and update parameters
17a8da1 feat(metrics): derive interface and device sampling rates
706adfb fix(placement): require compatible storage content and inventory evidence
6e64718 feat(replication): expose typed synchronization observations
3553c50 test(integration): add guarded disposable infrastructure profiles
3427659 perf(benchmarks): measure owned HTTPS streaming and monitoring lifecycle
852add0 test(package): verify typed workflows and preserve release metadata
```

Subsequent documentation commits complete this report and generated reference.
Only unrelated `.idea/` files remain outside implementation commits.
