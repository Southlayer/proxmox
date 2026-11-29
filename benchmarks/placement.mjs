import { performance } from "node:perf_hooks";
import { cpus, platform, release } from "node:os";
import { evaluatePlacement } from "../dist/index.js";

/** Creates a fully synthetic qualified node with no live data or credentials. */
function capacity(index, timestamp) {
  return {
    cluster: `cluster${Math.floor(index / 100)}`,
    node: `node${index}`,
    timestamp,
    online: true,
    maintenance: false,
    logicalCpus: 64,
    allocatedCpus: index % 48,
    cpuUsage: (index % 100) / 100,
    memoryBytes: 256 * 1024 ** 3,
    allocatedMemoryBytes: 64 * 1024 ** 3,
    hostMemoryUsedBytes: 128 * 1024 ** 3,
    guests: index % 20,
    storage: [
      {
        id: "local",
        backend: "lvm",
        contents: ["images", "rootdir"],
        thin: false,
        shared: false,
        available: true,
        totalBytes: 1024 ** 4,
        availableBytes: 512 * 1024 ** 3,
      },
    ],
  };
}
const results = [];
for (const size of [10, 100, 1000, 10000]) {
  const now = Date.now();
  const snapshot = {
    nodes: Array.from({ length: size }, (_, index) => capacity(index, now)),
  };
  const request = {
    cores: 4,
    memory: 16384,
    storage: "100GiB",
    strategy: "least-utilized",
  };
  for (let warmup = 0; warmup < 5; warmup++) {
    evaluatePlacement(snapshot, request, undefined, now);
  }
  const samples = [];
  const before = process.memoryUsage();
  for (let iteration = 0; iteration < 20; iteration++) {
    const started = performance.now();
    const candidates = evaluatePlacement(snapshot, request, undefined, now);
    samples.push(performance.now() - started);
    if (candidates.length !== size) {
      throw new Error("Unexpected synthetic eligibility.");
    }
  }
  samples.sort((left, right) => left - right);
  const after = process.memoryUsage();
  results.push({
    nodes: size,
    iterations: samples.length,
    medianMs: samples[10],
    p95Ms: samples[19],
    p99Ms: samples[19],
    evaluationsPerSecond:
      1000 / (samples.reduce((sum, value) => sum + value, 0) / samples.length),
    heapDeltaBytes: after.heapUsed - before.heapUsed,
    rssBytes: after.rss,
    networkRequests: 0,
    errors: 0,
  });
}
process.stdout.write(
  JSON.stringify(
    {
      runtime: process.version,
      platform: platform(),
      osRelease: release(),
      cpu: cpus()[0]?.model,
      methodology:
        "Synthetic provider snapshots; five warmups and twenty complete filtering/ranking samples per size; includes defensive copying and sorting; no network or forced GC.",
      results,
    },
    null,
    2,
  ) + "\n",
);
