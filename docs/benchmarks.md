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

Connection reuse, native HTTPS response consumption, streamed uploads, shared task
polling, long-duration memory behavior and real network latency require additional
controlled scenarios and remain outstanding. CPU microbenchmarks cannot establish
those properties. Results from one developer workstation are not production
performance claims. Reproduce on the same runtime/hardware and repeat runs before
making performance decisions. No remote or live benchmark was executed.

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
