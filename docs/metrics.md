# Historical metrics

Node, QEMU, LXC and node-local storage handles expose `metrics.rrd()`:

```ts
const points = await vm.metrics.rrd({
  timeframe: "hour",
  aggregation: "average",
});
```

Native timeframes are hour/day/week/month/year; nodes additionally support decade
in the pinned source. Aggregation maps average/max to native AVERAGE/MAX. Calls
perform one request without polling, persistence or a cache. Audit requirements:
Sys.Audit on the node, VM.Audit on guests, Datastore.Audit or
Datastore.AllocateSpace on storage. Response limits and cancellation are shared
with the client transport.

The reusable interface is a native finite-number-or-null series with unchanged
metric names. Each returned bucket is frozen. Missing keys stay absent, null gaps
stay null, and zero stays zero. This deliberately avoids normalizing unlike
measurements into misleading shared totals. Native timestamp `time` is Unix
seconds; memory and storage capacity fields are bytes, CPU utilization is a ratio,
load averages are counts, and network/disk activity rate fields are bytes/second.
Consult the actual source/release metric definitions before combining fields;
not every scope emits every field. Bucket resolution and retention are native.

QEMU host-side memory measurements are not proof of actual guest application
memory use. Allocated memory is not consumption; Guest Agent observations are a
separate API. LXC shares the host kernel. Storage utilization and capacity may
represent logical/thin capacity rather than guaranteed physical space. An
unavailable metric is never replaced with zero. No live monitoring certification
or measured monitoring performance is claimed.
