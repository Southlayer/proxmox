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
