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
