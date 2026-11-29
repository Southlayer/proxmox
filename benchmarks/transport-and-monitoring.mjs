import { createServer } from "node:https";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir, cpus, platform, release } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { performance } from "node:perf_hooks";
import { ProxmoxClient, auth, VMMetrics, counterRate } from "../dist/index.js";
import {
  normalizeVmMetrics,
  normalizeVmHistory,
} from "../dist/resources/metrics/vm-normalization.js";
import { taskFixture, nativeTaskStatus } from "../tests/task-fixture.mjs";

/** Measures bounded async runs without asserting production performance thresholds. */
async function measure(name, count, operation) {
  const samples = [];
  const before = process.memoryUsage();
  for (let index = 0; index < count; index++) {
    const started = performance.now();
    await operation();
    samples.push(performance.now() - started);
  }
  samples.sort((left, right) => left - right);
  const after = process.memoryUsage();
  return {
    name,
    count,
    medianMs: samples[Math.floor(count * 0.5)],
    p95Ms: samples[Math.min(count - 1, Math.floor(count * 0.95))],
    p99Ms: samples[Math.min(count - 1, Math.floor(count * 0.99))],
    operationsPerSecond:
      (count * 1000) / samples.reduce((sum, value) => sum + value, 0),
    heapDeltaBytes: after.heapUsed - before.heapUsed,
    rssBytes: after.rss,
  };
}
/** Supplies coherent synthetic current-status data, distinct from real Proxmox processing. */
function nativeStatus(counter = 0) {
  return {
    status: "running",
    pid: 1,
    uptime: counter,
    cpu: 0.5,
    cpus: 2,
    mem: 1024,
    memhost: 2048,
    maxmem: 4096,
    netin: counter * 100,
    netout: counter * 200,
    diskread: counter * 300,
    diskwrite: counter * 400,
  };
}

const directory = mkdtempSync(join(tmpdir(), "pvekit-benchmark-"));
const keyPath = join(directory, "key.pem");
const certPath = join(directory, "cert.pem");
execFileSync(
  "openssl",
  [
    "req",
    "-x509",
    "-newkey",
    "rsa:2048",
    "-nodes",
    "-keyout",
    keyPath,
    "-out",
    certPath,
    "-days",
    "1",
    "-subj",
    "/CN=localhost",
    "-addext",
    "subjectAltName=DNS:localhost",
  ],
  { stdio: "ignore" },
);
let requests = 0;
let connections = 0;
let uploadedBytes = 0;
const upid = "UPID:pve01:00000001:00000001:65000000:imgcopy::sdk@pve:";
/** Consumes local HTTPS payloads and returns native envelopes without emulating Proxmox latency. */
async function respond(request, response) {
  requests++;
  for await (const chunk of request) {
    uploadedBytes += chunk.length;
  }
  response.end(
    JSON.stringify({
      data: request.url.endsWith("/upload") ? upid : { value: 1 },
    }),
  );
}
const server = createServer(
  { key: readFileSync(keyPath), cert: readFileSync(certPath) },
  respond,
);
// Count actual TLS connections to distinguish keep-alive reuse from request count.
server.on("secureConnection", () => {
  connections++;
});
await new Promise((resolve) => server.listen(0, "localhost", resolve));
const endpoint = `https://localhost:${server.address().port}`;
const authentication = auth.token({
  id: "benchmark@pve!fixture",
  secret: "non-secret-fixture",
});
const client = new ProxmoxClient({
  endpoint,
  ca: readFileSync(certPath, "utf8"),
  auth: authentication,
});
const results = [];
try {
  results.push(
    await measure("owned-client-create-close-no-network", 100, async () => {
      const local = new ProxmoxClient({ endpoint, auth: authentication });
      await local.close();
    }),
  );
  results.push(
    await measure("local-verified-HTTPS-keepalive", 50, () =>
      client.raw.get(["fixture"]),
    ),
  );
  results.push(
    await measure("local-HTTPS-concurrency-8", 10, () =>
      Promise.all(Array.from({ length: 8 }, () => client.raw.get(["fixture"]))),
    ),
  );
  const image = join(directory, "fixture.iso");
  writeFileSync(image, Buffer.alloc(8 * 1024 * 1024));
  results.push(
    await measure("storage-file-multipart-stream-8MiB", 3, () =>
      client.nodes.get("pve01").storage.get("fixture").content.upload({
        path: image,
        content: "iso",
        filename: "fixture.iso",
        overwrite: true,
      }),
    ),
  );
  results.push(
    await measure("current-metrics-normalization-1000", 10, async () => {
      for (let index = 0; index < 1000; index++) {
        normalizeVmMetrics(nativeStatus(index), "pve01", 100, Date.now());
      }
    }),
  );
  results.push(
    await measure("historical-normalization-1000", 10, async () => {
      for (let index = 0; index < 1000; index++) {
        normalizeVmHistory({
          time: index,
          cpu: 0.5,
          memused: null,
          netin: 123,
        });
      }
    }),
  );
  results.push(
    await measure("counter-deltas-100000", 10, async () => {
      for (let index = 0; index < 100000; index++) {
        counterRate(index, index + 100, 1.5);
      }
    }),
  );
  const task = taskFixture();
  task.fixture.onStatus = () =>
    nativeTaskStatus(
      task.fixture.upid,
      task.fixture.statusReads >= 4 ? "stopped" : "running",
      task.fixture.statusReads >= 4 ? "OK" : undefined,
    );
  try {
    results.push(
      await measure("shared-task-waiters-16", 1, () =>
        Promise.all(
          Array.from({ length: 16 }, () => task.task.wait({ interval: 1 })),
        ),
      ),
    );
    results.push({
      name: "shared-task-native-read-count",
      observers: 16,
      statusReads: task.fixture.statusReads,
      logReads: task.fixture.logReads,
    });
  } finally {
    await task.client.close();
  }
  let samples = 0;
  const lifecycle = new AbortController();
  const watchers = Array.from({ length: 16 }, (_, index) =>
    new VMMetrics(
      {
        /** Models only local status read overhead; no additional HTTP request. */ async get() {
          return nativeStatus(++samples);
        },
      },
      ["fixture"],
      "pve01",
      100 + index,
      () => lifecycle.signal,
    ).watch({ interval: 10 }),
  );
  try {
    results.push(
      await measure("16-independent-metrics-watchers-10ms", 10, () =>
        Promise.all(watchers.map((watcher) => watcher.next())),
      ),
    );
  } finally {
    for (const watcher of watchers) {
      await watcher.return();
    }
    lifecycle.abort();
  }
  const duration = Number(process.env.PVEKIT_BENCH_DURATION_MS ?? 1000);
  if (!Number.isSafeInteger(duration) || duration < 100 || duration > 60000) {
    throw new Error("Benchmark duration must be 100–60000 milliseconds.");
  }
  const start = performance.now();
  const memory = [];
  let cycles = 0;
  let nextMemorySample = 0;
  while (performance.now() - start < duration) {
    for (let index = 0; index < 100; index++) {
      const local = new ProxmoxClient({ endpoint, auth: authentication });
      local.nodes.get("pve01").qemu.get(100);
      await local.close();
      cycles++;
    }
    if (performance.now() - start >= nextMemorySample) {
      memory.push({
        elapsedMs: performance.now() - start,
        ...process.memoryUsage(),
      });
      nextMemorySample += 1000;
    }
    if (memory.length > 100) {
      memory.shift();
    }
    await new Promise((resolve) => setImmediate(resolve));
  }
  results.push({
    name: "sustained-client-lifecycle",
    durationMs: performance.now() - start,
    cycles,
    retainedMemoryObservations: memory.length,
    first: memory[0],
    last: memory.at(-1),
    errors: 0,
  });
} finally {
  await client.close();
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
  rmSync(directory, { recursive: true, force: true });
}
// Allow native socket-close callbacks to settle before reporting active resources.
await new Promise((resolve) => setImmediate(resolve));
const activeBeforeDrain = process.getActiveResourcesInfo();
for (let turn = 0; turn < 10; turn++) {
  await new Promise((resolve) => setImmediate(resolve));
}
process.stdout.write(
  JSON.stringify(
    {
      runtime: process.version,
      platform: platform(),
      osRelease: release(),
      cpu: cpus()[0]?.model,
      methodology:
        "Local verified HTTPS plus injected monitoring; no Proxmox or remote network; local latency includes TLS/kernel/event-loop costs; no forced GC or production claims.",
      requests,
      connections,
      uploadedBytes,
      activeBeforeDrain,
      activeResources: process.getActiveResourcesInfo(),
      results,
    },
    null,
    2,
  ) + "\n",
);
