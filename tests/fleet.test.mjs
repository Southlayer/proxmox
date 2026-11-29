import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxFleet } from "../dist/resources/fleet/index.js";

/** Creates a no-network caller-owned client fixture. */
function client() {
  return {
    closes: 0,
    /** Records explicit fixture shutdown. */ async close() {
      this.closes += 1;
    },
  };
}
test("Fleet registration is lazy, defensive and retains caller client ownership", async () => {
  const fleet = new ProxmoxFleet();
  const first = client();
  const labels = { tier: "gold" };
  fleet.register("a", first, { region: "custom", labels });
  labels.tier = "changed";
  assert.equal(fleet.list()[0].metadata.labels.tier, "gold");
  assert.throws(() => fleet.register("a", client()), { code: "validation" });
  assert.throws(() => fleet.register("b", first), { code: "validation" });
  assert.equal(fleet.get("a"), first);
  await fleet.close();
  assert.equal(first.closes, 0);
  assert.throws(() => fleet.get("a"), { code: "closed" });
});
test("Fleet filtering, concurrency and partial failure preserve qualified identities", async () => {
  const fleet = new ProxmoxFleet(2);
  fleet.register("fra", client(), { region: "eu" });
  fleet.register("ams", client(), { region: "eu" });
  fleet.register("unknown", client());
  let active = 0;
  let maximum = 0;
  const result = await fleet.observe(
    async () => {
      active += 1;
      maximum = Math.max(maximum, active);
      await new Promise((resolve) => setImmediate(resolve));
      active -= 1;
      return { node: "pve01", vmid: 100 };
    },
    { region: "eu" },
  );
  assert.equal(maximum, 2);
  assert.deepEqual(
    result.map((item) => item.cluster),
    ["fra", "ams"],
  );
  const partial = await fleet.observe(async () => {
    throw new Error("secret-token");
  });
  assert.equal(partial.length, 3);
  assert.ok(partial.every((item) => !item.available));
  assert.ok(!JSON.stringify(partial).includes("secret-token"));
  await assert.rejects(
    fleet.observe(
      async () => {
        throw new Error();
      },
      { strict: true },
    ),
    { code: "response" },
  );
  await fleet.close();
});
test("Fleet removal transfers ownership and cancellation stops queued reads", async () => {
  const fleet = new ProxmoxFleet(1);
  const owned = client();
  const removed = client();
  fleet.register("owned", owned, { owned: true });
  fleet.register("removed", removed, { owned: true });
  assert.equal(fleet.remove("removed"), removed);
  const controller = new AbortController();
  controller.abort();
  let calls = 0;
  await assert.rejects(
    fleet.observe(
      async () => {
        calls += 1;
      },
      { signal: controller.signal },
    ),
    { code: "cancelled" },
  );
  assert.equal(calls, 0);
  await fleet.close();
  await fleet.close();
  assert.equal(owned.closes, 1);
  assert.equal(removed.closes, 0);
});

test("Fleet placement honors region and registered exclusions before collection", async () => {
  const fleet = new ProxmoxFleet();
  let calls = 0;
  /** Returns an empty but explicitly observed native cluster. */
  function emptyCluster() {
    return {
      nodes: {
        /** Counts explicit capacity reads. */ async list() {
          calls += 1;
          return [];
        },
      },
      cluster: {
        /** Supplies an empty guest inventory. */ async guests() {
          return [];
        },
      },
      ha: {
        /** Supplies an empty native HA inventory. */ async status() {
          return [];
        },
      },
      /** Retains caller ownership. */ async close() {},
    };
  }
  fleet.register("a", emptyCluster(), { region: "eu" });
  fleet.register("b", emptyCluster(), {
    region: "eu",
    placement: { enabled: false },
  });
  fleet.register("c", emptyCluster());
  assert.deepEqual(
    await fleet.placement.find({
      cores: 1,
      memory: 1024,
      storage: "1GiB",
      region: "eu",
    }),
    [],
  );
  assert.equal(calls, 1);
  assert.deepEqual(
    await fleet.placement.find({
      cores: 1,
      memory: 1024,
      storage: "1GiB",
      region: "missing",
    }),
    [],
  );
  assert.equal(calls, 1);
  await fleet.close();
});

test("Fleet deadlines and shutdown settle even when a callback ignores its signal", async () => {
  const fleet = new ProxmoxFleet();
  fleet.register("a", client());
  await assert.rejects(
    fleet.observe(() => new Promise(() => {}), { timeoutMs: 5 }),
    { code: "timeout" },
  );
  const waiting = fleet.observe(() => new Promise(() => {}));
  await fleet.close();
  await assert.rejects(waiting, { code: "closed" });
});
test("Fleet qualified lookups never mix colliding VMIDs", async () => {
  const fleet = new ProxmoxFleet();
  const first = client();
  const second = client();
  first.qemu = {
    /** Resolves a local fake identity. */ async find(vmid) {
      return { owner: "a", vmid };
    },
  };
  second.qemu = {
    /** Resolves the other cluster's colliding ID. */ async find(vmid) {
      return { owner: "b", vmid };
    },
  };
  fleet.register("a", first);
  fleet.register("b", second);
  assert.equal((await fleet.qemu.find({ cluster: "b", vmid: 100 })).owner, "b");
  assert.equal(fleet.clusters.get("a"), first);
  await fleet.close();
});

test("Fleet validates filters before callbacks and closes every owned client after a close failure", async () => {
  const fleet = new ProxmoxFleet(1);
  let closed = 0;
  const bad = client();
  bad.close = async () => {
    closed += 1;
    throw new Error("private");
  };
  const good = client();
  good.close = async () => {
    closed += 1;
  };
  fleet.register("bad", bad, { owned: true });
  fleet.register("good", good, { owned: true });
  let calls = 0;
  await assert.rejects(
    fleet.observe(
      async () => {
        calls += 1;
      },
      { labels: { tier: 42 }, timeoutMs: 1000 },
    ),
    { code: "validation" },
  );
  assert.equal(calls, 0);
  const first = fleet.close();
  assert.equal(first, fleet.close());
  await assert.rejects(first, { code: "connection" });
  assert.equal(closed, 2);
});
test("Fleet history aligns only complete average buckets and never sums MAX peaks", async () => {
  const { aggregateFleetHistory } =
    await import("../dist/resources/fleet/index.js");
  const series = [
    {
      cluster: "a",
      node: "n",
      points: [
        { time: 1, netin: 10, netout: null },
        { time: 2, netin: 20 },
      ],
    },
    { cluster: "b", node: "n", points: [{ time: 1, netin: 30, netout: 4 }] },
  ];
  const rows = aggregateFleetHistory(series);
  assert.equal(rows[0].bytesInPerSecond, 40);
  assert.equal(rows[0].bytesOutPerSecond, undefined);
  assert.equal(rows[1].bytesInPerSecond, undefined);
  assert.equal(
    aggregateFleetHistory(series, "max")[0].bytesInPerSecond,
    undefined,
  );
});

/** Creates conservative, fully observed capacity without network access. */
function capacityNode(node = "pve01") {
  return {
    cluster: "native",
    node,
    timestamp: Date.now(),
    online: true,
    maintenance: false,
    logicalCpus: 8,
    physicalCores: 4,
    allocatedCpus: 0,
    cpuUsage: 0.1,
    memoryBytes: 32 * 1024 ** 3,
    allocatedMemoryBytes: 0,
    hostMemoryUsedBytes: 0,
    guestIds: [],
    storage: [
      {
        id: "local",
        backend: "lvm",
        contents: ["images"],
        thin: false,
        available: true,
        totalBytes: 1024 ** 4,
        availableBytes: 1024 ** 4,
      },
    ],
  };
}
test("Fleet registered node restrictions dominate preferences and request allowlists", async () => {
  const fleet = new ProxmoxFleet();
  fleet.register("fra", client(), {
    region: "eu",
    placement: { excludeNodes: ["pve02"] },
  });
  fleet.register("ams", client(), { region: "other" });
  let reads = 0;
  for (const id of ["fra", "ams"]) {
    fleet.setCapacityProvider(id, {
      /** Supplies deterministic qualified capacity evidence. */ async snapshot() {
        reads += 1;
        return { nodes: [capacityNode(), capacityNode("pve02")] };
      },
    });
  }
  const candidates = await fleet.placement.find({
    cores: 1,
    memory: 1024,
    storage: "1GiB",
    region: "eu",
    includeRejected: true,
    allow: { nodes: [{ cluster: "fra", node: "pve02" }] },
    preferences: { clusters: ["fra"], weight: 1000 },
  });
  assert.equal(reads, 1);
  assert.ok(candidates.every((candidate) => !candidate.eligible));
  assert.ok(
    candidates.every((candidate) =>
      candidate.rejections.includes("node-excluded"),
    ),
  );
  assert.equal(fleet.clusters.get("fra").closes, 0);
  const regional = await fleet.placement.find({
    cores: 1,
    memory: 1024,
    storage: "1GiB",
    region: "eu",
  });
  assert.equal(regional.length, 1);
  assert.equal(regional[0].cluster, "fra");
  await fleet.close();
});
test("Fleet simulation shares one capacity read and accounts for earlier allocations", async () => {
  const fleet = new ProxmoxFleet();
  fleet.register("fra", client(), { region: "eu" });
  let reads = 0;
  fleet.setCapacityProvider("fra", {
    /** Provides a single finite host for greedy simulation. */ async snapshot() {
      reads += 1;
      return { nodes: [capacityNode()] };
    },
  });
  const plan = await fleet.placement.simulate([
    { id: "first", cores: 8, memory: 1024, storage: "1GiB", region: "eu" },
    { id: "second", cores: 1, memory: 1024, storage: "1GiB", region: "eu" },
  ]);
  assert.equal(reads, 1);
  assert.equal(plan[0].candidate.cluster, "fra");
  assert.equal(plan[1].candidate, undefined);
  assert.ok(plan[1].candidates[0].rejections.includes("insufficient-cpu"));
  await fleet.close();
});

test("automatic client and Fleet inspection never traverses retained authentication credentials", async () => {
  const { inspect } = await import("node:util");
  const { ProxmoxClient, auth } = await import("../dist/index.js");
  const cluster = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({
      id: "sdk@pve!test",
      secret: "private-inspection-secret",
    }),
  });
  const fleet = new ProxmoxFleet();
  fleet.register("private", cluster);
  for (const object of [cluster, fleet]) {
    assert.ok(
      !inspect(object, { depth: null }).includes("private-inspection-secret"),
    );
    assert.ok(!JSON.stringify(object).includes("private-inspection-secret"));
  }
  await fleet.close();
  await cluster.close();
});

test("aligned history weights native CPU capacity and preserves incomplete gauges", async () => {
  const { aggregateFleetHistory } =
    await import("../dist/resources/fleet/index.js");
  const result = aggregateFleetHistory([
    {
      cluster: "a",
      node: "n1",
      points: [{ time: 1, cpu: 1, maxcpu: 2, memused: 5, memtotal: 10 }],
    },
    {
      cluster: "b",
      node: "n2",
      points: [{ time: 1, cpu: 0, maxcpu: 6, memused: 6, memtotal: 20 }],
    },
  ]);
  assert.equal(result[0].cpuUsage, 0.25);
  assert.equal(result[0].memoryUsedBytes, 11);
  assert.equal(result[0].memoryTotalBytes, 30);
});

test("Fleet template catalogs keep region selection and unavailable clusters explicit", async () => {
  const fleet = new ProxmoxFleet(2);
  let reads = 0;
  const healthy = client();
  healthy.templates = {
    /** Preserves native template family and cluster-local identity. */
    async list() {
      reads += 1;
      return [{ type: "lxc", vmid: 9000, node: "pve01", template: true }];
    },
  };
  const failed = client();
  failed.templates = {
    /** Failure text must not escape the Fleet safe envelope. */
    async list() {
      throw new Error("private-catalog-error");
    },
  };
  fleet.register("fra", healthy, { region: "eu" });
  fleet.register("unreachable", failed, { region: "eu" });
  fleet.register("unlocated", client());
  try {
    const observations = await fleet.inventory.templates({ region: "eu" });
    assert.equal(observations.length, 2);
    assert.equal(reads, 1);
    assert.equal(observations[0].cluster, "fra");
    assert.equal(observations[0].value[0].vmid, 9000);
    assert.equal(observations[1].available, false);
    assert.ok(!JSON.stringify(observations).includes("private-catalog-error"));
    await assert.rejects(
      fleet.inventory.templates({ region: "eu", strict: true }),
    );
  } finally {
    await fleet.close();
  }
  assert.equal(healthy.closes, 0);
});
