# Fleet management

`ProxmoxFleet` registers existing independent clients without I/O. Metadata uses
optional application-defined region/location strings and labels. Caller-owned
clients remain open when Fleet closes. Register with `owned:true` only to transfer
shutdown responsibility; remove() returns ownership to the caller. Registering the
same client under multiple identities is rejected to avoid ambiguous ownership.

```typescript
const fleet = new ProxmoxFleet(4);
fleet.register("fra", frankfurtClient, {
  region: "custom-region",
  placement: { excludeNodes: ["pve03"] },
});
const results = await fleet.status({ region: "custom-region" });
const candidates = await fleet.placement.find({
  cores: 4,
  memory: 16384,
  storage: "100GiB",
  region: "custom-region",
});
```

`get(id)` provides ordinary cluster administration; `observe(callback, options)`
collects bounded cluster-qualified results. Errors contain stable codes, never
remote messages or credentials. Default observations return partial results;
`strict:true` rejects incomplete collection. Cancellation/deadline stops local
work. Callbacks must honor the supplied signal. No callback or write is retried.
Registry changes do not redirect reads already in progress.

Placement reuses existing capacity providers and pure ranking. Registered disabled
clusters, denylists and allowlists cannot be relaxed by request policies. Missing
region metadata does not match an explicit region. `placement.capacity(request)`
returns partial diagnostics. Planning does not reserve resources or imply
cross-cluster native migration or HA support.

`fleet.clusters.get(id)` returns the original cluster client. `fleet.qemu.list()`,
`fleet.lxc.list()`, `fleet.nodes.list()` and `fleet.storage.list()` use native
aggregate discovery without per-guest requests. Results remain wrapped by cluster
identity, including partial failures. Qualified `qemu.find({cluster,vmid})` and
`lxc.find({cluster,vmid})` resolve only within that explicit cluster. No cross-cluster
migration is inferred. `fleet.metrics.current()` exposes capacity-derived weighted
host and allocation observations with component timestamps; guest memory and
network rate aggregation are not fabricated from unavailable capacity fields.

## Complete inventory and metrics observations

`fleet.inventory` lists pools, native tasks, SDN families, per-node networks and
capabilities through existing verified resources. Node fan-out is bounded to four;
failures remain explicit node envelopes within cluster envelopes. Registry filtering
is validated before timers and requests. Owned-client shutdown is bounded, attempts
every client even after a failure, and repeated close calls share one result.

`metrics.current()` reuses capacity's existing guest discovery response, exposing
cluster-qualified guest counts, template counts, native memory, separate QEMU host
memory and per-guest counters. Guest memory accuracy is not invented. Counters have
individual guest-start epochs and are not blindly summed. Capacity includes region
breakdowns with component timestamps; absent region metadata is never guessed.
`metrics.history({timeframe:"hour",aggregation:"average",region})` returns per-node
native buckets and exact-timestamp network-rate aggregation only when collection
and buckets are complete. MAX peaks are retained per series rather than summed as
simultaneous rates. Historical CPU uses verified native `maxcpu` denominators only when available;
missing denominators remain unavailable. Summed interface traffic
can count intra-infrastructure traffic more than once; it is not unique external
bandwidth. All inventories remain constrained by native ACL visibility.

Pinned native RRD storage and writer schemas also provide historical `maxcpu`
gauges. Complete aligned AVERAGE buckets expose a capacity-weighted CPU **bucket
estimate** and summed host-memory gauges. This is not an exact time-weighted CPU
ratio when capacity changes within a bucket. Missing denominators stay unavailable;
MAX peaks remain unaggregated. Original per-node data is preserved for application
aggregation policies.

Unified compute templates and node/storage images are also available through
`inventory.templates(selectors)` and `inventory.images(scope, selectors)`. See
[catalogs and routing](catalog-routing.md) and the guarded functions in
`examples/feature-freeze.mjs` in the source checkout.

Cross-cluster shared storage requires caller-verified `sharedIdentity` mappings
on provider observations. Native names alone never establish a common allocation
namespace. See [capacity identity boundaries](capacity.md).
