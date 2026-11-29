import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth, VMMetrics, counterRate } from "../dist/index.js";
import { MetricsSampler } from "../dist/resources/metrics/sampling.js";
import { normalizeVmMetrics } from "../dist/resources/metrics/vm-normalization.js";

/** Full local status with independent host and balloon observations. */
function status(overrides = {}) {
  return {
    status: "running",
    cpu: 0.2,
    cpus: 4,
    maxmem: 100,
    mem: 120,
    memhost: 120,
    uptime: 10,
    pid: 42,
    netin: 100,
    netout: 200,
    diskread: 300,
    diskwrite: 400,
    ...overrides,
  };
}
/** Creates a deterministic clock that advances only during explicitly requested waits. */
function clock() {
  let time = 0;
  return {
    /** Fixed wall clock deliberately unrelated to elapsed monotonic time. */ wall() {
      return 1700000000000;
    },
    /** Monotonic milliseconds. */ monotonic() {
      return time;
    },
    /** Advances locally without installing timers. */ async wait(
      milliseconds,
      signal,
    ) {
      signal.throwIfAborted();
      time += milliseconds;
    },
  };
}

test("VM current distinguishes host/guest/allocated memory and preserves raw per-device evidence", () => {
  const data = status({
    nics: { tap100i0: { netin: 12, netout: 34 } },
    blockstat: { scsi0: { rd_bytes: 56, wr_bytes: 78 } },
    pressurecpusome: 1.5,
  });
  const current = normalizeVmMetrics(data, "pve01", 100, 123);
  assert.equal(current.memory.usage, 1.2);
  assert.equal(current.memory.source, "host");
  assert.equal(current.memory.guestUsed, undefined);
  assert.equal(current.interfaces.tap100i0.bytesIn, 12);
  assert.equal(current.devices.scsi0.bytesWritten, 78);
  assert.equal(current.pressure.cpuSome, 1.5);
  assert.equal(current.pressure.ioFull, undefined);
  data.nics.tap100i0.netin = 99;
  assert.equal(current.raw.nics.tap100i0.netin, 12);
  const guest = normalizeVmMetrics(
    status({ mem: 60, ballooninfo: { total_mem: 100, free_mem: 40 } }),
    "pve01",
    100,
    123,
  );
  assert.equal(guest.memory.source, "guest");
  assert.equal(guest.memory.guestUsed, 60);
  assert.equal(guest.memory.hostUsed, 120);
  const stopped = normalizeVmMetrics(
    { status: "stopped", maxmem: 100 },
    "pve01",
    100,
    123,
  );
  assert.equal(stopped.memory.used, undefined);
  assert.equal(stopped.cpu.usage, undefined);
  assert.throws(
    () => normalizeVmMetrics(status({ netin: -1 }), "pve01", 100, 123),
    { code: "response" },
  );
});

test("VM history reuses native RRD rates, sorts chronologically and preserves gaps", async () => {
  let request;
  const resource = new VMMetrics(
    {
      /** Supplies out-of-order native already-consolidated buckets. */ async get(
        path,
        options,
      ) {
        request = { path, options };
        return [
          { time: 2, netin: 90, memused: null },
          { time: 1, netin: 50 },
        ];
      },
    },
    ["nodes", "pve01", "qemu", "100"],
    "pve01",
    100,
    () => new AbortController().signal,
  );
  const history = await resource.history({ timeframe: "day", cf: "MAX" });
  assert.deepEqual(
    history.map((point) => point.timestamp),
    [1, 2],
  );
  assert.equal(history[1].networkInPerSecond, 90);
  assert.equal(history[1].memoryUsed, undefined);
  assert.equal(history[1].raw.memused, null);
  assert.equal(request.options.parameters.cf, "MAX");
});

test("watch rates use monotonic elapsed time and bounded weighted CPU evidence", async () => {
  const values = [
    status(),
    status({ uptime: 12, cpu: 0.6, netin: 500, diskread: 900 }),
    status({ uptime: 14, cpu: 0.4, netin: 900, diskread: 1500 }),
    status({ uptime: 1, pid: 43, netin: 1 }),
  ];
  let reads = 0;
  const resource = new VMMetrics(
    {
      /** Returns one explicitly requested local status snapshot. */ async get() {
        return values[reads++];
      },
    },
    ["fixture"],
    "pve01",
    100,
    () => new AbortController().signal,
    clock(),
  );
  const iterator = resource.watch({ interval: 2000 });
  assert.equal(reads, 0);
  const first = (await iterator.next()).value;
  assert.equal(first.network.bytesInPerSecond, undefined);
  first.network.bytesIn = 999999; // Consumers cannot corrupt the retained baseline.
  const second = (await iterator.next()).value;
  assert.equal(second.network.bytesInPerSecond, 200);
  assert.equal(second.disk.readBytesPerSecond, 300);
  assert.equal(second.cpu.averageUsage, 0.4);
  const third = (await iterator.next()).value;
  assert.equal(third.cpu.averageUsage, 0.45);
  const restart = (await iterator.next()).value;
  assert.equal(restart.network.bytesInPerSecond, undefined);
  assert.equal(restart.cpu.averageUsage, undefined);
  await iterator.return();
  assert.equal((await iterator.next()).done, true);
  assert.equal(reads, 4);
  assert.equal(counterRate(100, 50, 2), undefined);
  assert.equal(counterRate(100, 300, 2.5), 80);
  assert.equal(counterRate(undefined, 300, 2), undefined);
});

test("sampling rejects identity changes and missing counters without negative throughput", async () => {
  const observations = [
    normalizeVmMetrics(status(), "pve01", 100, 1),
    normalizeVmMetrics(status({ netin: 50 }), "pve01", 100, 2),
    normalizeVmMetrics(status(), "pve02", 100, 3),
    normalizeVmMetrics(status({ netin: undefined }), "pve02", 100, 4),
  ];
  const iterator = new MetricsSampler(
    async () => observations.shift(),
    { interval: 10 },
    new AbortController().signal,
    clock(),
  );
  await iterator.next();
  for (let index = 0; index < 3; index++) {
    assert.equal(
      (await iterator.next()).value.network.bytesInPerSecond,
      undefined,
    );
  }
  await iterator.return();
});

test("watch failure terminates once without retries or overlapping requests", async () => {
  let release;
  let requests = 0;
  const iterator = new MetricsSampler(
    async () => {
      requests++;
      return new Promise((resolve) => {
        release = resolve;
      });
    },
    {},
    new AbortController().signal,
  );
  const first = iterator.next();
  await assert.rejects(iterator.next(), { code: "capacity" });
  release(normalizeVmMetrics(status(), "pve01", 100, 1));
  await first;
  await iterator.return();
  assert.equal(requests, 1);
  const failure = new MetricsSampler(
    async () => {
      throw new Error("local fixture");
    },
    {},
    new AbortController().signal,
  );
  await assert.rejects(failure.next(), /local fixture/);
  assert.equal((await failure.next()).done, true);
});

test("watch cancellation, early return and client close interrupt pending timers", async () => {
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Local status response only. */ async request() {
        return status();
      },
    },
  });
  try {
    const metrics = client.nodes.get("pve01").qemu.get(100).metrics;
    assert.throws(() => metrics.watch({ interval: 0 }), { code: "validation" });
    const controller = new AbortController();
    const cancelled = metrics.watch({
      interval: 10000,
      signal: controller.signal,
    });
    await cancelled.next();
    const nextCancelled = cancelled.next();
    controller.abort();
    await assert.rejects(nextCancelled, { code: "cancelled" });
    const ended = metrics.watch({ interval: 10000 });
    await ended.next();
    const pending = ended.next();
    await ended.return();
    assert.equal((await pending).done, true);
    const closed = metrics.watch({ interval: 10000 });
    await closed.next();
    const nextClosed = closed.next();
    await client.close();
    await assert.rejects(nextClosed, { code: "closed" });
  } finally {
    await client.close();
  }
});

// Resource-specific snapshots share transport/history components without QEMU memory assumptions.
test("node container and cluster metrics preserve their distinct observation sources", async () => {
  const { NodeMetrics, ContainerMetrics, ClusterMetrics } =
    await import("../dist/index.js");
  const node = new NodeMetrics({}, ["fixture"], "pve01", async () => ({
    cpu: 0.5,
    cpuinfo: { cpus: 16, cores: 8 },
    memory: { total: 100, used: 50, available: 40 },
    raw: { host: "fixture" },
  }));
  const current = await node.current();
  assert.equal(current.cpu.physical, 8);
  assert.equal(current.cpu.logical, 16);
  const container = new ContainerMetrics(
    {},
    ["fixture"],
    "pve01",
    200,
    async () => ({ status: "stopped", maxmem: 100 }),
  );
  const observed = await container.current();
  assert.equal(observed.memoryUsed, undefined);
  assert.equal(observed.memoryAllocated, 100);
  const cluster = new ClusterMetrics(async () => []);
  assert.deepEqual((await cluster.current()).resources, []);
  assert.equal((await cluster.current()).partial, true);
  assert.equal(
    counterRate(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER + 1, 1),
    undefined,
  );
});

// Network latency and wall-clock corrections must not corrupt throughput denominators.
test("watching uses actual irregular monotonic time and independent device baselines", async () => {
  let time = 0;
  let wall = 100000;
  let reads = 0;
  const resource = new VMMetrics(
    {
      /** Supplies coherent per-interface and per-device cumulative evidence. */ async get() {
        reads++;
        return status({
          netin: reads * 1000,
          nics: { eth0: { netin: reads * 500, netout: 0 } },
          blockstat: {
            scsi0: { rd_bytes: reads * 750, wr_bytes: reads * 250 },
          },
        });
      },
    },
    ["fixture"],
    "pve01",
    100,
    () => new AbortController().signal,
    {
      /** Deliberately moves wall-clock time backwards. */ wall() {
        wall -= 10000;
        return wall;
      },
      /** Independent monotonic measurement clock. */ monotonic() {
        return time;
      },
      /** Simulates 500 ms latency/jitter beyond the requested 2-second interval. */ async wait() {
        time += 2500;
      },
    },
  );
  const watcher = resource.watch({ interval: 2000 });
  const first = (await watcher.next()).value;
  const second = (await watcher.next()).value;
  assert.ok(second.timestamp < first.timestamp);
  assert.equal(second.network.bytesInPerSecond, 400);
  assert.equal(second.interfaces.eth0.bytesInPerSecond, 200);
  assert.equal(second.devices.scsi0.readBytesPerSecond, 300);
  assert.equal(second.devices.scsi0.writeBytesPerSecond, 100);
  await watcher.return();
  const nextWatcher = resource.watch();
  for await (const sample of nextWatcher) {
    assert.equal(sample.network.bytesInPerSecond, undefined);
    break;
  }
  assert.equal((await nextWatcher.next()).done, true);
});
