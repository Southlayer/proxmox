# Local benchmark methodology

Run `npm run build` followed by `node benchmarks/local.mjs`. The command emits JSON
with runtime, OS, CPU, architecture, sample count, median/P95/P99, operations/sec,
heap delta, RSS and active resource types. Redirect results to a local file.
The harness imports built JavaScript and performs no network activity. Credentials
are fixed non-secret fixtures. Request concurrency is bounded to batches of 16.

Cases cover resource handles, QEMU/LXC builders, native form serialization, JSON
parsing, repeated client construction/shutdown and injected concurrent dispatch.
Synchronous cases warm up 500 times and sample 5000 operations. Timer and loop
cost is included. Heap changes include GC/JIT effects and are not retained-memory
or leak estimates. No baseline threshold or regression claim is imposed from one
run. Injected dispatch excludes TLS, connection reuse and Proxmox processing.

Additional controlled scenarios now run with
`node benchmarks/transport-and-monitoring.mjs`. They create temporary localhost
certificates, trust that CA on an owned client, and clean up files and sockets.
OpenSSL is a benchmark-only prerequisite. Set
`PVEKIT_BENCH_DURATION_MS=60000` for the measured one-minute lifecycle profile.
The command emits JSON with runtime, CPU/OS, percentiles, request/connection and
upload counts, memory samples, active resources and error counts. Samples are
bounded to 100; GC is not forced. Monitoring fixtures exclude Proxmox processing.
Run `node benchmarks/placement.mjs` for synthetic clusters of 10–10000 nodes.
Neither command contacts live infrastructure. Results include local TLS/kernel
and event-loop overhead and establish no production performance guarantee.

## Observed local run

macOS 27.0.0, ARM64, Apple M4; 5000 samples per case. Microseconds include
measurement overhead; single-run observations, not comparative claims.

| Case                      | Node 24 median/P95/P99 us | Node 26 median/P95/P99 us |
| ------------------------- | ------------------------- | ------------------------- |
| resource-handle           | 0.125 / 0.375 / 1.083     | 0.125 / 0.417 / 1.250     |
| qemu-builder              | 0.750 / 0.917 / 1.333     | 0.791 / 1.625 / 3.958     |
| lxc-builder               | 1.000 / 1.125 / 1.333     | 1.000 / 1.167 / 2.750     |
| native-form-serialization | 0.583 / 0.625 / 0.792     | 0.541 / 1.750 / 28.833    |
| json-response-parsing     | 0.167 / 0.209 / 0.250     | 0.208 / 0.458 / 9.416     |
| client-create-close       | 5.416 / 6.292 / 11.958    | 3.500 / 45.916 / 90.250   |

Injected concurrent dispatch completed 1600 requests with zero errors per run.
Only PipeWrap appeared in the end-of-run active-resource snapshot. This is not
a long-duration leak test or a measure of network throughput.

## Extended controlled run (2026-11-29)

Both runtimes ran on the same Apple M4 / Darwin 27 ARM64 workstation. Each owned
HTTPS scenario submitted 133 requests over eight connections and streamed three
8 MiB payloads (25166769 multipart bytes). Error counts were zero. Sixteen task
waiters shared four status reads. Independent metrics watchers preserve their own
sampling semantics. After resource drainage only PipeWrap remained; this single
snapshot and one-minute run are not proof of leak freedom.

| Case                                 | Node 24 median / P95 / P99 ms | Node 26 median / P95 / P99 ms |
| ------------------------------------ | ----------------------------- | ----------------------------- |
| local-verified-HTTPS-keepalive       | 0.1628 / 0.4014 / 8.4665      | 0.1610 / 0.4085 / 11.1834     |
| local-HTTPS-concurrency-8            | 0.8230 / 5.0730 / 5.0730      | 0.7577 / 5.1242 / 5.1242      |
| storage-file-multipart-stream-8MiB   | 10.6707 / 12.2005 / 12.2005   | 9.3956 / 10.7016 / 10.7016    |
| current-metrics-normalization-1000   | 1.0663 / 2.4905 / 2.4905      | 1.1151 / 2.0436 / 2.0436      |
| historical-normalization-1000        | 0.0158 / 0.1966 / 0.1966      | 0.0154 / 0.1430 / 0.1430      |
| counter-deltas-100000                | 0.0923 / 0.7579 / 0.7579      | 0.0964 / 1.0956 / 1.0956      |
| 16-independent-metrics-watchers-10ms | 11.2512 / 11.3275 / 11.3275   | 11.2781 / 11.4409 / 11.4409   |

Percentiles use 50 keepalive samples, ten batches for concurrency/normalization,
three uploads and ten watcher batches; low sample counts limit tail interpretation.
The sustained lifecycle profile ran 60 seconds on each runtime, recording process
memory without forced GC; RSS includes allocator/JIT effects, not just SDK state.

## Synthetic placement run

Five warmups and twenty full defensive-copy/filter/rank samples per size;
zero network requests and zero errors. Median / P95 / P99 in milliseconds:

| Nodes | Node 24                     | Node 26                     |
| ----- | --------------------------- | --------------------------- |
| 10    | 0.0379 / 0.0593 / 0.0593    | 0.0448 / 0.0568 / 0.0568    |
| 100   | 0.2236 / 1.8181 / 1.8181    | 0.2175 / 0.4665 / 0.4665    |
| 1000  | 1.9554 / 2.9267 / 2.9267    | 1.7644 / 2.3841 / 2.3841    |
| 10000 | 21.6251 / 25.6200 / 25.6200 | 21.2719 / 26.2361 / 26.2361 |

## Roadmap-local workloads

Run `node benchmarks/roadmap.mjs` after building. Twenty finite batches measure
Fleet-style capacity aggregation (1000 nodes), graph construction/traversal (10000
resources), 1000 managed configuration diffs, 1000 bounded bulk callbacks and 1000
local provisioning stages. JSON includes runtime, Darwin/CPU identity, median/P95/
P99 milliseconds, heap delta, RSS, request counts and errors. There is no network,
forced GC, Proxmox processing or production-throughput claim. Memory includes
JIT/allocator/GC effects; twenty samples provide limited tail precision.

| Roadmap-local case             | Node 24 median / P95 / P99 ms | Node 26 median / P95 / P99 ms |
| ------------------------------ | ----------------------------- | ----------------------------- |
| topology-10000-resources       | 19.596 / 23.725 / 23.725      | 18.784 / 24.563 / 24.563      |
| fleet-capacity-1000-nodes      | 0.221 / 0.760 / 0.760         | 0.172 / 0.966 / 0.966         |
| configuration-diff-1000        | 1.086 / 6.345 / 6.345         | 0.439 / 5.279 / 5.279         |
| bulk-1000-concurrency-4        | 0.082 / 0.380 / 0.380         | 0.059 / 0.314 / 0.314         |
| provisioning-1000-local-stages | 0.569 / 0.922 / 0.922         | 0.505 / 0.968 / 0.968         |

## Feature-freeze measurements

All four benchmark commands were rerun independently with Node 24.13.0 and
26.13.1 on Apple M4 / Darwin 27.0.0 ARM64. Raw finite measurements (including
heap/RSS, active resources and request counts) are retained in
[Node 24 local](benchmark-results/node-24-local.json),
[Node 24 placement](benchmark-results/node-24-placement.json),
[Node 24 roadmap](benchmark-results/node-24-roadmap.json),
[Node 24 transport](benchmark-results/node-24-transport.json),
[Node 26 local](benchmark-results/node-26-local.json),
[Node 26 placement](benchmark-results/node-26-placement.json),
[Node 26 roadmap](benchmark-results/node-26-roadmap.json) and
[Node 26 transport](benchmark-results/node-26-transport.json).

The expanded roadmap suite includes 30 qualified Fleet reads with four workers,
a 1000-transition event batch and 32 simultaneous explicitly opened/read/closed
subscriptions. Twenty samples include loop/allocation and event-loop overhead;
event sampling includes its explicitly requested 10 ms polling interval and
initial baseline read. Event throughput is per **whole measured batch**, not
per native event. All network request counts are zero in this suite; injected
source reads are separately counted (600 Fleet, 40 single-event-batch and 1280
multiple-subscription reads across twenty samples). Local event comparisons retain
bounded state and honor consumer backpressure; these are not native push events.

| Roadmap batch                            | Node 24 median / P95 / P99 ms | Node 26 median / P95 / P99 ms |
| ---------------------------------------- | ----------------------------- | ----------------------------- |
| topology-10000-resources                 | 19.7908 / 25.0424 / 25.0424   | 18.3118 / 23.9903 / 23.9903   |
| fleet-capacity-1000-nodes                | 0.2520 / 0.8330 / 0.8330      | 0.1815 / 0.6621 / 0.6621      |
| configuration-diff-1000                  | 1.1698 / 3.0495 / 3.0495      | 0.7005 / 1.7436 / 1.7436      |
| bulk-1000-concurrency-4                  | 1.4427 / 7.7791 / 7.7791      | 1.4309 / 10.4559 / 10.4559    |
| provisioning-1000-local-stages           | 0.5121 / 1.1985 / 1.1985      | 0.5238 / 2.1078 / 2.1078      |
| fleet-30-cluster-reads-concurrency-4     | 0.1483 / 0.8875 / 0.8875      | 0.1302 / 0.6231 / 0.6231      |
| event-subscription-1000-transition-batch | 11.6335 / 11.9364 / 11.9364   | 11.6955 / 15.7202 / 15.7202   |
| 32-event-subscriptions-open-read-close   | 16.9498 / 20.8106 / 20.8106   | 19.2725 / 50.4046 / 50.4046   |

The controlled transport suite again used 133 localhost HTTPS requests over eight
connections and three 8 MiB streamed uploads (25166769 multipart bytes). Sixteen
task waiters shared four status reads. Each runtime completed its sixty-second
client-lifecycle profile with zero recorded errors. After drainage only PipeWrap
remained in active-resource snapshots. Heap deltas may be negative because GC is
not forced; RSS includes JIT/allocator effects. No thresholds are asserted, no
production performance comparison is claimed, and a finite run cannot certify
absence of every leak or real-infrastructure failure mode.
