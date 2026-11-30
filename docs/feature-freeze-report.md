# Feature-freeze acceptance report

The package remains **0.1.3** with zero mandatory runtime dependencies. This
report records local acceptance, not live or production qualification. Independent clean-install runtime and artifact results are recorded below. See [requirement matrix](roadmap-next-checklist.md) for the complete scope
and [public API inventory](public-api-inventory.md) for every explicit export and
public class member. Generated API pages contain detailed signatures.

The feature-freeze additions close unified compute template and storage-image
catalogs, verified native routing policies and routing/storage graph dependencies.
The parser review also fixed storage identities incorrectly receiving array indices.
Final routing checks added BGP/EVPN policy and Fabric bindings, native IS-IS
configuration and explicit controller/interface/redistribution dependencies.
Caller-verified shared-storage identities now deduplicate capacity and carry
storage-only reservations across cluster aliases; unknown identities stay explicit.
Fleet, capacity/placement, declarative plans, multi-stage provisioning, bounded bulk,
inferred events and detailed topology reuse the established native resources and
retain explicit I/O, mutations and ownership. No second placement/metrics engine,
background service, additional npm package or runtime dependency was introduced.

## Verification boundary

M1–M9.2 and M12–M17 have locally verified supported SDK implementations. Native
families are source-verified to the revisions in compatibility.md and await live
verification. M11 local documentation/package/release preparation is implemented;
hosted trust setup is an owner release prerequisite. M10 retains live/audit gates.
M18 is awaiting production/release qualification, not declared complete.

Native protocol/permission/backend/version limitations remain documented in the
resource guides. Console WebSockets are caller-owned authenticated transports;
metrics are optional observations with explicit units/provenance; placement is a
snapshot and never reserves capacity. Checkpoint continuation requires explicit
identity/state reconciliation. Missing resources under an unavailable source are
not inferred deletions. Topology is dependency evidence, not an outage guarantee.

## Public API and compatibility

All 28 explicit package entry points are retained. A separately built `4161ef6`
checkout was compared with the current runtime surface: **357 export occurrences
and 1428 prototype members**, with zero removals or export-kind changes. This
presence comparison complements source/signature review and packed strict TS
consumer workflows; it is not proof of semantic equivalence for every behavior.
The storage-ID correction intentionally restores documented native string IDs.
No existing export or method was removed and no version bump was introduced.
The additive `cluster-available` event identifies recovery after a source outage;
TypeScript consumers with exhaustive event switches should handle this new case.

The full inventory is generated with `node scripts/public-api-inventory.mjs`.
`node scripts/api-compatibility.mjs /path/to/built/baseline` checks runtime export
and prototype presence against a separately built source checkout. Existing ESM,
native CommonJS and declaration consumers continue to use the same modules.

## Examples

Read [Fleet](fleet.md), [placement](placement.md), [capacity](capacity.md),
[provisioning](provisioning.md), [declarative configuration](declarative.md),
[events](events.md), [topology](topology.md), [metrics](metrics.md) and
[catalogs/routing](catalog-routing.md). Source-checkout examples include
`examples/feature-freeze.mjs`: lazy regional registry with registered node
exclusions, regional metrics/candidates/dependencies, explicitly selected
provisioning with preflight, managed diff/plan and cancellable event consumption.
The example only exports functions; importing it never contacts infrastructure.

## External acceptance gates

- Authorized disposable live infrastructure, failure/recovery and native protocol/backend validation.
- Final production/security/release qualification and explicit owner publication authorization.
- Three moderate development-tool findings through minimatch/TypeDoc/Markdown plugin,
  GHSA-g3hv-75wg-m249. Runtime-only audit is clean; no suppression or incompatible override.

No live infrastructure was contacted. No package was published, version changed,
release tag created or branch pushed. Local commits are recorded at the end of
this report; unrelated IDE files remain uncommitted.

## Independent acceptance results

| Gate                                                                 | Node 24.13.0                         | Node 26.13.1                         |
| -------------------------------------------------------------------- | ------------------------------------ | ------------------------------------ |
| npm ci --ignore-scripts                                              | Pass                                 | Pass                                 |
| Strict typecheck and production build                                | Pass                                 | Pass                                 |
| Unit/contract/regression tests                                       | 345 passed, zero failed/skipped      | 345 passed, zero failed/skipped      |
| Documentation generation / authored JSDoc / local links / formatting | Pass, zero TypeDoc warnings          | Pass, zero TypeDoc warnings          |
| Packed independent ESM/native CommonJS/strict TS consumers           | Pass, all 28 subpaths                | Pass, all 28 subpaths                |
| Integration harness disabled validation                              | 3 live suites skipped, zero executed | 3 live suites skipped, zero executed |
| Production dependency audit                                          | 0 vulnerabilities                    | 0 vulnerabilities                    |
| Full dependency audit                                                | 3 moderate dev findings; gate open   | 3 moderate dev findings; gate open   |
| npm pack --dry-run / metadata / artifact scan                        | Pass                                 | Pass                                 |
| Local / placement / roadmap / controlled HTTPS benchmarks            | Completed                            | Completed                            |
| 60-second lifecycle profile                                          | Completed, zero recorded errors      | Completed, zero recorded errors      |

Source-pinned mocked contracts are part of the ordinary regression suite; the
runner does not claim a misleading separate live-contract test count. Tests cover
builder and parameter validation, native responses, authentication/TLS/CA/hostname
mismatch/isolation, storage streaming, lifecycle/cancellation/timeouts, task errors,
concurrency, new catalogs/routing, Fleet partial discovery and public compatibility.
No assertion, security gate or existing test was removed to obtain these results.
A transient npm-registry DNS failure during rechecking was retried successfully;
both final audits again confirmed the recorded three development findings and
zero production findings.

Artifact verification checks version 0.1.3, MIT/public metadata, zero runtime
dependencies, declaration/runtime targets for every export, ESM/CommonJS class
identity and strict installed TS workflows. It rejects IDE files, environment
files, tests/fixtures, unintended certificates/keys and embedded private-key
material. No package publication, hosted workflow or live environment was used.
The build has no import-time I/O or top-level await in its public module graph;
script-only documentation generators may use top-level await.

## Benchmark evidence

[Benchmark methodology, tables and raw results](benchmarks.md) cover initialization,
resource handles/builders, serialization/parsing, local verified TLS reuse/concurrency,
streaming, shared tasks, metrics current/history/counters/watchers, 10–10000-node
placement, capacity/graph construction, diff, provisioning, bulk, Fleet reads and
single/multiple event subscriptions. Both runtimes ran the same finite synthetic
workloads plus the sixty-second lifecycle profile on Apple M4 / Darwin 27 ARM64.
These are reproducible local measurements, not production performance claims.
RSS/heap and active-resource snapshots are recorded without forced GC; a finite
run does not prove leak freedom. External network/Proxmox processing is excluded.

## Release recommendation and remaining qualification

Keep the owner-selected working version **0.1.3**. Given the additive feature
expansion, recommend **0.2.0** for the next explicitly authorized release after
reviewing the open security/live gates. Do not label this 1.0 or production
certification. No independently pending local implementation is recorded in the
current matrix; supported native/version restrictions remain explicit. Live
routing/failover/console/backend/certificate and interruption/recovery drills,
independent final security review and release authorization remain open.

Unrelated `.idea/` files are intentionally excluded. Public module boundaries remain
inside @southlayer/proxmox; catalogs reuse storage and native policies reuse sdn.
No CLI/MCP/AI service, standalone PBS package, database or persistent scheduler was
added. Historical PBS research is marked superseded/out of scope.

## Local implementation commits

The continuation from 4161ef6 includes:

- f50111b — fix(storage): preserve native identities in array responses
- 4f06c0a — feat(infrastructure): complete catalogs and native routing policies
- b60a700 — fix(sdn): preserve distinct native routing observation views
- e6f66ed — fix(sdn): validate malformed JavaScript routing inputs
- ab7fe14 — test(stabilization): verify public surfaces and measured workloads
- 04937e2 — feat(sdn): bind native routing controllers and topology dependencies
- d7ba500 — feat(capacity): account for verified cross-cluster shared storage
- 04e0c51 — ci(release): require both supported runtimes before publication
- 42a2909 — fix(sdn): encode empty prefix replacement as explicit removal
- 3d276db — feat(sdn): expose native prefix inventory metadata and digests
- c14c841 — fix(events): report cluster recovery and bound empty baselines
- ea77d0a — perf(topology): reuse aggregate routing and storage metadata

The final documentation commit follows these verified changes and is reported by `git log 4161ef6..HEAD --oneline`. Previous native
resource, Fleet, placement, workflow and observation commits are preserved in
history; this cycle does not rewrite them.

## Package entry points

No subpath was removed or added during this continuation; new catalog types use
`/storage` and routing types use `/sdn`. The complete explicit module set is:

```text
@southlayer/proxmox
@southlayer/proxmox/firewall
@southlayer/proxmox/sdn
@southlayer/proxmox/guest-agent
@southlayer/proxmox/cloud-init
@southlayer/proxmox/qemu
@southlayer/proxmox/tasks
@southlayer/proxmox/storage
@southlayer/proxmox/backups
@southlayer/proxmox/hardware
@southlayer/proxmox/certificates
@southlayer/proxmox/placement
@southlayer/proxmox/access
@southlayer/proxmox/metrics
@southlayer/proxmox/ha
@southlayer/proxmox/replication
@southlayer/proxmox/console
@southlayer/proxmox/lxc
@southlayer/proxmox/ceph
@southlayer/proxmox/fleet
@southlayer/proxmox/bulk
@southlayer/proxmox/capacity
@southlayer/proxmox/pools
@southlayer/proxmox/declarative
@southlayer/proxmox/provisioning
@southlayer/proxmox/topology
@southlayer/proxmox/events
@southlayer/proxmox/notifications
```

## Practical API examples

Registration is local; all following awaits are explicit observations. Supplied
clients remain caller-owned. Region metadata is application-defined.

```typescript
const fleet = new ProxmoxFleet(2);
fleet.register("fra1", frankfurtClient, {
  region: "eu-central-1",
  labels: { tier: "enterprise" },
  placement: { excludeNodes: ["pve03", "pve04"] },
});
fleet.register("ams1", amsterdamClient, { region: "eu-west-1" });
const candidates = await fleet.placement.find({
  cores: 4,
  memory: 16384,
  storage: "100GiB",
  region: "eu-central-1",
  exclude: { nodes: [{ cluster: "fra1", node: "pve02" }] },
});
const capacity = await fleet.capacity({ region: "eu-central-1" });
const metrics = await fleet.metrics.current({ region: "eu-central-1" });
const templates = await fleet.inventory.templates({ region: "eu-central-1" });
const topology = await fleet.topology.get({
  include: ["guests", "storage", "sdn"],
});
const impact = topology.impact({ cluster: "fra1", type: "node", id: "pve01" });
```

Explicit provisioning and configuration planning use existing typed builders. The
caller selects a candidate and supplies controlled IDs/template/storage; preflight
and placement revalidation are not reservations. Start defaults off. The wait call
below is a remote mutation boundary and must only run in an authorized environment.

```typescript
await fleet.placement.revalidate(selectedCandidate, requirements);
const node = fleet.clusters
  .get(selectedCandidate.cluster)
  .nodes.get(selectedCandidate.node);
const plan = new VMProvisioningBuilder()
  .template(9000)
  .vmid(105)
  .name("web-01")
  .cpu(cpu.host(4))
  .memory(16384)
  .diskSize("scsi0", "100GiB")
  .start(false)
  .build();
const execution = node.qemu.provision(plan);
await execution.preflight({ signal });
await execution.wait({ signal });
const checkpoint = execution.checkpoint(); // Application owns persistence/reconciliation.
const vm = node.qemu.get(105);
const diff = await vm.config.diff({ cores: 8 });
const configurationPlan = await vm.config.plan({ cores: 8 }); // Read-only, digest-bound.
```

Event observation is explicit polling; baseline creation does not emit a fabricated
creation event. Abort or break cleans up the subscription.

```typescript
for await (const event of fleet.events.watch({
  resources: ["qemu", "lxc", "node"],
  region: "eu-central-1",
  interval: 2000,
  signal,
})) {
  consume(event);
}
await fleet.close(); // Caller-owned clients stay open.
```

## Native provenance

The final native routing/controller/Fabric relationship review uses
[pve-network 024540f0a61c90d4a39045c1ebbb3e5883a30e84](https://github.com/proxmox/pve-network/tree/024540f0a61c90d4a39045c1ebbb3e5883a30e84/src/PVE),
including API2/Network/SDN policies and Controllers/{Plugin,BgpPlugin,EvpnPlugin,IsisPlugin}.pm.
Storage/image contracts use
[pve-storage 3ac027fd9fcd8fdfe6bb3acb1e4b58e8cd1cfde8](https://github.com/proxmox/pve-storage/tree/3ac027fd9fcd8fdfe6bb3acb1e4b58e8cd1cfde8/src/PVE);
aggregate resource/template observations use
[pve-manager e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3](https://github.com/proxmox/pve-manager/tree/e5ac6d6f3d47fa3d780a8ac7c1ef271e136078c3).
The full [compatibility matrix](compatibility.md) records the remaining pinned
QEMU/LXC/access/common/cluster/HA authorities, methods, permissions, native response
semantics, units and version restrictions. Source verification is distinguished
from actual live release certification. Global shared-storage identity is an
application-provided observation, not an invented native Proxmox field.
