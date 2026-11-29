import { performance } from "node:perf_hooks";
import { cpus, platform, release, arch } from "node:os";
import {
  ProxmoxClient,
  auth,
  VMConfigBuilder,
  LXCConfigBuilder,
} from "../dist/index.js";
import { serializeParameters } from "../dist/core/request.js";

const iterations = 5000;
const credentials = auth.token({
  id: "benchmark@pve!local",
  secret: "non-secret-fixture",
});
let requests = 0;
/** Creates an inert client with a caller-owned local transport; no network can be accessed. */
function client() {
  return new ProxmoxClient({
    endpoint: "https://benchmark.invalid",
    auth: credentials,
    transport: {
      /** Models only local dispatch and response handoff; never connects to an endpoint. */
      async request() {
        requests++;
        return { value: 1 };
      },
    },
  });
}
/** Summarizes one local sample distribution; microsecond values include timer/loop overhead. */
function summary(name, values, elapsed, before, after, count) {
  values.sort((a, b) => a - b);
  return {
    name,
    iterations: count,
    opsPerSecond: count / (elapsed / 1000),
    medianUs: values[Math.floor(values.length * 0.5)],
    p95Us: values[Math.floor(values.length * 0.95)],
    p99Us: values[Math.floor(values.length * 0.99)],
    heapDeltaBytes: after.heapUsed - before.heapUsed,
    rssBytes: after.rss,
  };
}
/** Runs a bounded synchronous benchmark after a warmup; results are observational, not pass/fail claims. */
function measure(name, operation) {
  for (let i = 0; i < 500; i++) {
    operation();
  }
  const values = [];
  const before = process.memoryUsage();
  const started = performance.now();
  for (let i = 0; i < iterations; i++) {
    const sample = performance.now();
    operation();
    values.push((performance.now() - sample) * 1000);
  }
  return summary(
    name,
    values,
    performance.now() - started,
    before,
    process.memoryUsage(),
    iterations,
  );
}

const shared = client();
const results = [];
try {
  results.push(
    measure("resource-handle", () => shared.nodes.get("pve01").qemu.get(100)),
  );
  results.push(
    measure("qemu-builder", () =>
      new VMConfigBuilder().name("benchmark").memory(1024).build(),
    ),
  );
  results.push(
    measure("lxc-builder", () =>
      new LXCConfigBuilder()
        .hostname("benchmark")
        .memory(1024)
        .cores(2)
        .build(),
    ),
  );
  results.push(
    measure("native-form-serialization", () =>
      serializeParameters({
        method: "POST",
        path: ["fixture"],
        parameters: { name: "a b &=+", memory: 1024, enabled: false },
      }),
    ),
  );
  results.push(
    measure("json-response-parsing", () =>
      JSON.parse('{"data":{"cpu":0,"mem":null}}'),
    ),
  );
  const before = process.memoryUsage();
  const values = [];
  const started = performance.now();
  for (let i = 0; i < iterations; i++) {
    const sample = performance.now();
    const local = client();
    await local.close();
    values.push((performance.now() - sample) * 1000);
  }
  results.push(
    summary(
      "client-create-close",
      values,
      performance.now() - started,
      before,
      process.memoryUsage(),
      iterations,
    ),
  );
  const concurrentStarted = performance.now();
  // Each batch is bounded to 16, matching default client admission rather than an unbounded fan-out.
  for (let batch = 0; batch < 100; batch++) {
    await Promise.all(
      Array.from({ length: 16 }, () => shared.raw.get(["fixture"])),
    );
  }
  results.push({
    name: "injected-concurrent-dispatch",
    requests,
    elapsedMs: performance.now() - concurrentStarted,
    errorCount: 0,
  });
} finally {
  await shared.close();
}
process.stdout.write(
  JSON.stringify(
    {
      runtime: process.version,
      platform: platform(),
      osRelease: release(),
      architecture: arch(),
      cpuModel: cpus()[0]?.model,
      methodology:
        "Local injected transport; no network; 500 warmup iterations for synchronous cases; per-operation timer overhead included; heap observations without forced GC.",
      activeResourceTypes: process.getActiveResourcesInfo(),
      results,
    },
    null,
    2,
  ) + "\n",
);
