# Placement and capacity planning

```ts
import { PlacementPolicyBuilder } from "@southlayer/proxmox/placement";
import { memory } from "@southlayer/proxmox/qemu";
const policy = new PlacementPolicyBuilder()
  .cpuOvercommit(3)
  .memoryOvercommit(1)
  .reserveMemory(memory.gib(8))
  .reserveStorage("50GiB")
  .excludeNodes(["pve03"])
  .build();
const candidates = await client.placement.find(
  {
    cores: 4,
    memory: memory.gib(16),
    storage: "100GiB",
    strategy: "least-utilized",
    includeRejected: true,
  },
  policy,
);
```

Placement is read-only. It never provisions, reserves, migrates, starts, stops,
reconfigures or deletes anything. Selecting a candidate races concurrent allocation.
Applications own atomic reservations, persistence, quotas, billing, tenant
authorization and final provisioning. Supply outstanding reservations explicitly;
there is no database, Redis, distributed lock or local scheduler.

Memory requests/reservations are MiB, disk requests use explicit binary/decimal
units, and storage reservation fields are bytes. CPU requests are vCPUs; admission
uses logical processors times explicit overcommit, never conflating physical cores
with threads. Effective memory is the smaller of configured-allocation headroom
and observed-host headroom, minus host/application reservations. Observed host
utilization is evidence, not guaranteed allocatable capacity. Defaults disallow
memory overcommit and thin/unknown-thickness backends. allowThin explicitly permits
such backends but still limits requests to reported free bytes; it does not certify
physical capacity. Native storage status does not prove thin/thick allocation.

The default PveCapacityProvider reads ACL-visible guests, node status, HA status,
node storage and networks. At most four node workers run concurrently, each with
sequential requests. Partial node failures preserve safe missing-evidence warnings.
Missing maintenance/capacity evidence rejects eligibility. Visibility may omit
other users' allocations; the SDK cannot certify complete global capacity from an
ACL-filtered response. Virtual disk allocation uses exact native image/rootdir content sizes where
visible, deduplicating volume IDs; missing sizes remain unknown. Local QEMU/LXC
templates use qemu:VMID/lxc:VMID identities, and requested local template volumes
are checked through native content listing. Guest memory, hardware and application
labels are not fabricated from unrelated fields.
Use an application-supplied CapacityProvider with explicit evidence when requiring
these capabilities. CPU model text is not automatic live-migration compatibility
certification. Network visibility alone does not prove end-to-end connectivity.

`new Placement(provider, policy)` and pure `evaluatePlacement(snapshot, request,
policy, now)` use the same engine. Providers may supply physical/logical CPUs,
configured allocations, host measurements, explicit thin/shared evidence,
networks, templates, CPU compatibility labels, hardware and application labels.
Required unavailable evidence fails closed. Duplicate cluster/node identities are
rejected. Stale/future timestamps, maintenance, availability, allow/deny lists,
capacity floors and reservations are hard constraints. No high score overrides
eligibility. Default results include only eligible nodes; includeRejected exposes
reasons, missing fields, warnings, requested/effective capacity and contributions.
A valid query with no eligible nodes returns []. Provider-wide discovery failures
remain transport errors rather than being misreported as complete empty capacity.

Least-utilized uses CPU idle and memory/storage headroom fractions; weighted allows
explicit nonnegative contribution weights. Bin-packing reverses those soft scores;
spread prefers fewer guests. Custom scoring receives a defensive snapshot.
Ties use cluster-qualified lexical identity. Shared storage is evaluated once per
candidate, never summed across nodes; shared-backend reservations apply across all
nodes in that cluster seeing the same storage ID. Cross-cluster shared backends
need an explicit global identity in future providers before aggregation is safe.
Policies are not authorization controls and do not restrict administrative access.

## Future Fleet integration contract

M15 keeps Fleet in `@southlayer/proxmox/fleet`. A registry will compose independent
clients/providers; authentication/TLS remain client-local. Optional region/location
are application strings, labels are application-owned, and no geographic naming
scheme is imposed. Registered allowlists, exclusions and disabled placement are
hard constraints which requests cannot relax. Request exclusions only narrow
eligibility. Explicit region filtering excludes nonmatching/missing metadata;
without a region all otherwise eligible registrations may participate.

Reuse this engine with cluster-qualified identities, bounded cross-cluster
collection and partial-failure evidence. Do not average utilization percentages or
sum shared-storage views blindly. Fleet metrics must preserve timestamps, sampling
intervals, missing/unreachable observations and capacity-weighted CPU contributions.
No Fleet registry, remote reservation or multi-cluster runtime is implemented here.

Malformed JavaScript requirement shapes and unknown request fields are rejected
before provider collection; future Fleet fields are not silently ignored today.
Local regression coverage also checks bounded default-provider workers and partial
node observations rather than merely testing the pure engine.

Storage admission requires native images support for the default QEMU workload,
or rootdir with guestType="lxc". Backup-only storage is rejected regardless of
free bytes. The provider inventories relevant exact virtual-volume sizes and
requested template volumes with sequential bounded requests per node. Native LVM
and LVM-thin plugin allocation semantics establish known thickness for those two
backends; others remain unknown rather than guessed from free-space figures.
Collection timestamps conservatively mark the start of the snapshot, preventing
slow collection from presenting old components as newly measured.

## Batch simulation

`placement.simulate([{id:"first",cores:4,memory:8192,storage:"100GiB"}])`
collects one snapshot and applies the same eligibility/ranking algorithm greedily
in input order. Each selected proposal adds simulated CPU/RAM/storage reservations
for subsequent requests; shared storage uses existing cluster-qualified accounting.
`simulatePlacement(snapshot,requests,policy)` provides a pure no-I/O alternative.
Results expose selected candidates, all rejection evidence and cumulative simulated
reservations. This is not global optimization or an atomic capacity reservation.
Caller reservations must exclude allocations already present in observed resources.

## Advanced qualified admission and Fleet simulation

Fleet accepts cumulative qualified `exclude` filters and intersecting `allow`
filters. Registered exclusions become hard `node-excluded` diagnostics when rejected
candidates are requested; no preference can override them. `preferredRegion` and
ordered `preferences.regions/clusters/storage` add soft contributions only.
`affinity` and `antiAffinity` refer to `{cluster,vmid}` observations; unknown resource
placement fails closed. `eligibility(node)` is an explicit hard application callback
over a defensive snapshot and must return a boolean. This is planning, not HA.

Reservations may include `guestId`; a qualified reservation already represented
by the observed guest inventory is excluded from capacity subtraction. Otherwise
applications must exclude provisioned resources themselves. Candidate diagnostics
include applied reservations, effective policy and observation age.

`fleet.setCapacityProvider(id,provider)` installs caller-owned, explicitly verified
capacity/label/hardware evidence without network activity. Registry restrictions
still apply. `fleet.placement.simulate(requests)` collects a single broad snapshot,
applies each request's region/label/qualified restrictions, and reuses the existing
greedy simulation and ranking functions. Earlier proposals reduce subsequent
capacity, including shared storage. No resources are allocated or reserved.

Providers can mark genuinely cross-cluster shared allocation namespaces with
`storage.sharedIdentity`. A caller reservation's `sharedStorageIdentity` applies
its storage bytes to that identity across cluster/storage aliases while CPU/RAM
remain bound to its declared cluster/node. Greedy simulations automatically carry
the selected storage's explicit identity into later simulated reservations. Native
storage names never imply this relationship. Applications remain responsible for
verified mappings, atomic reservations and excluding allocations already observed;
unknown cross-cluster sharing cannot be inferred safely from the native API.
