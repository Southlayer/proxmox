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

## Current VM observations and explicit sampling

```ts
const current = await vm.metrics.current();
const history = await vm.metrics.history({ timeframe: "hour", cf: "AVERAGE" });
const controller = new AbortController();
for await (const observation of vm.metrics.watch({
  interval: 2000,
  signal: controller.signal,
})) {
  console.log(
    observation.network.bytesInPerSecond,
    observation.disk.readBytesPerSecond,
  );
  if (observation.uptime && observation.uptime > 3600) {
    break;
  }
}
```

Current uses a single full native status read. timestamp is local Unix milliseconds;
history timestamps retain native Unix seconds. CPU usage is a ratio relative to
assigned virtual CPUs. Network and block status fields are cumulative byte counters;
history fields are already consolidated bytes/second. No guest command or extra
Guest Agent request is made. Per-interface nics and QMP blockstat records are
exposed only when provided. Pressure fields retain native avg10 percentages.
Disk capacity is the native root disk capacity, never invented aggregate capacity.

Memory used retains native mem: balloon total_mem minus free_mem when available,
otherwise host fallback. hostUsed is memhost including QEMU overhead. guestUsed is
unavailable without both balloon total/free observations; enabling an agent is not
proof of accurate guest memory. usage divides used by allocated and can exceed
one. Values are never clamped. Raw nested evidence is copied independently.
Stopped guests may report absent or zero observations; no synthetic running usage.

Watchers are polling, not server streaming. One request occurs per requested next
sample, with a minimum delay after the previous sample. Slow consumers reduce
request frequency. Rates use actual monotonic elapsed time, not wall-clock changes
or configured interval. Initial, missing, reset, restarted, PID-changed and
identity-changed counters have no rate. A migration can stale a node-scoped handle;
resolve a new handle explicitly after errors rather than silently rediscovering.
CPU averageUsage is a trapezoidal time-weighted estimate across consecutive valid
samples since the last identity/CPU-capacity reset; missing CPU samples reset it.
It is an estimate between sampled ratios, not an additional native measurement.

Each watcher retains one defensive sample and constant-size averaging state.
Equivalent watchers remain independent: the existing task monitor has different
subscription semantics and cannot safely share arbitrary demand timing. Budget
one status read per active watcher per requested interval. Read failures terminate
without retry; caller cancellation, client shutdown and iterator return interrupt
pending local work. Concurrent next calls reject with capacity rather than queue
without bound. Break/return releases the timer without cancelling remote tasks.
For multiple VMs use a bounded application worker pool. Do not average CPU ratios
without capacity weighting or double-count shared storage in aggregation. Cluster
and future Fleet aggregation must retain qualified identities, missing/stale
observations and partial failures; no Fleet API is introduced here.

Node and LXC metrics additionally expose current(), reusing existing validated
status readers. Node observations distinguish physical cores/logical threads and
host memory; LXC preserves cgroup/native status without inventing balloon or QGA
data. cluster.metrics.current() returns an explicitly ACL-filtered resource
snapshot rather than unsafe summed storage or averaged utilization. These resources
retain rrd() unchanged where native endpoints exist. Counter-derived rates are
unavailable above JavaScript safe-integer precision; raw numeric evidence remains.
Node/container watchers and Fleet aggregation are not exposed as implemented APIs.

Watcher-derived rates also apply to matching per-interface and per-device counters.
New, missing or reset device counters have no synthetic baseline. Collection delay
and irregular consumption are included in monotonic elapsed time; wall-clock
corrections affect timestamps only, never throughput denominators.
