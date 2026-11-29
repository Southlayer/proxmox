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
