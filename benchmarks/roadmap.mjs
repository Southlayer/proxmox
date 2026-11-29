import { performance } from "node:perf_hooks";
import { cpus, release } from "node:os";
import {
  Bulk,
  InfrastructureEvents,
  ProxmoxClient,
  ProxmoxFleet,
  auth,
  ProvisioningExecution,
  diffConfiguration,
  resourceTopology,
  summarizeCapacity,
} from "../dist/index.js";
const results = [];
let injectedRequests = 0;
/** Measures finite local operations including loop, timer and allocation overhead. */
async function measure(name, operation) {
  const timings = [];
  const before = process.memoryUsage();
  const requestsBefore = injectedRequests;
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
    operationsPerSecond: 20000 / timings.reduce((sum, value) => sum + value, 0),
    injectedRequests: injectedRequests - requestsBefore,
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
const fleet = new ProxmoxFleet(4);
for (let index = 0; index < 30; index += 1) {
  fleet.register(`cluster-${index}`, new ProxmoxClient({
    endpoint: "https://benchmark.invalid",
    auth: auth.token({ id: "benchmark@pve!local", secret: "synthetic" }),
    transport: {
      /** Counts injected read dispatches; no real transport or infrastructure is contacted. */
      async request() {
        injectedRequests += 1;
        return { version: "synthetic", release: "synthetic", repoid: "synthetic" };
      },
    },
  }), { owned: true, region: `region-${index % 3}` });
}
try {
  await measure("fleet-30-cluster-reads-concurrency-4", async () => {
    const result = await fleet.observe((client) => client.version());
    if (result.some((item) => !item.available)) {
      throw new Error("Synthetic Fleet read failed.");
    }
  });
} finally {
  await fleet.close();
}
const events = new InfrastructureEvents(async () => {
  injectedRequests += 1;
  return [{ cluster: "synthetic", available: true, timestamp: Date.now(), value: resources.slice(0, 1000).map((resource) => ({ ...resource, status: String(injectedRequests) })) }];
});
await measure("event-subscription-1000-transition-batch", async () => {
  let count = 0;
  for await (const event of events.watch({ interval: 10 })) {
    void event;
    count += 1;
    if (count === 1000) {
      break;
    }
  }
});
await measure("32-event-subscriptions-open-read-close", async () => {
  const watchers = Array.from({ length: 32 }, () => events.watch({ interval: 10 }));
  try {
    await Promise.all(watchers.map((watcher) => watcher.next()));
  } finally {
    await Promise.all(watchers.map((watcher) => watcher.return()));
  }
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
