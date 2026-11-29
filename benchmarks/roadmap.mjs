import { performance } from "node:perf_hooks";
import { cpus, release } from "node:os";
import {
  Bulk,
  ProvisioningExecution,
  diffConfiguration,
  resourceTopology,
  summarizeCapacity,
} from "../dist/index.js";
const results = [];
/** Measures finite local operations including loop, timer and allocation overhead. */
async function measure(name, operation) {
  const timings = [];
  const before = process.memoryUsage();
  for (let sample = 0; sample < 20; sample += 1) {
    const start = performance.now();
    await operation();
    timings.push(performance.now() - start);
  }
  timings.sort((left, right) => left - right);
  results.push({
    name,
    samples: timings.length,
    medianMs: timings[10],
    p95Ms: timings[19],
    p99Ms: timings[19],
    heapDeltaBytes: process.memoryUsage().heapUsed - before.heapUsed,
    rssBytes: process.memoryUsage().rss,
    networkRequests: 0,
    errors: 0,
  });
}
const resources = Array.from({ length: 10000 }, (_, index) => ({
  id: `qemu/${index + 100}`,
  type: "qemu",
  node: `pve${index % 100}`,
  raw: {},
}));
const nodes = Array.from({ length: 1000 }, (_, index) => ({
  cluster: `c${index % 10}`,
  node: `n${index}`,
  timestamp: Date.now(),
  logicalCpus: 32,
  cpuUsage: 0.25,
  storage: [
    { id: "shared", shared: true, totalBytes: 1000000, availableBytes: 500000 },
  ],
}));
await measure("topology-10000-resources", async () => {
  resourceTopology("cluster", resources).impact(
    JSON.stringify(["cluster", "node", "node/pve0"]),
  );
});
await measure("fleet-capacity-1000-nodes", async () => {
  summarizeCapacity({ nodes });
});
await measure("configuration-diff-1000", async () => {
  for (let index = 0; index < 1000; index += 1) {
    diffConfiguration(
      { cores: "4", memory: 8192 },
      { cores: 4, memory: 16384 },
    );
  }
});
await measure("bulk-1000-concurrency-4", async () => {
  await new Bulk().execute(
    Array.from({ length: 1000 }, (_, index) => index),
    async (value) => value,
    { concurrency: 4 },
  );
});
await measure("provisioning-1000-local-stages", async () => {
  await new ProvisioningExecution(
    Array.from({ length: 1000 }, (_, index) => ({
      id: `step-${index}`,
      run: async () => {},
    })),
  ).wait();
});
console.log(
  JSON.stringify(
    {
      runtime: process.version,
      platform: process.platform,
      osRelease: release(),
      cpu: cpus()[0]?.model,
      methodology:
        "Twenty finite local batches; no Proxmox/network, no forced GC; includes loop/allocation overhead, not production throughput.",
      results,
      activeResources: process.getActiveResourcesInfo(),
    },
    null,
    2,
  ),
);
