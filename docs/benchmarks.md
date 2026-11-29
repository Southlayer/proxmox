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
