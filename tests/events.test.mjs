import test from "node:test";
import assert from "node:assert/strict";
import { InfrastructureEvents } from "../dist/index.js";
test("events are lazy and unavailable clusters never appear as resource removal", async () => {
  let reads = 0;
  const events = new InfrastructureEvents(async () => {
    reads += 1;
    if (reads === 2) {
      return [
        { cluster: "a", available: false, code: "connection", timestamp: 2 },
      ];
    }
    return [
      {
        cluster: "a",
        available: true,
        timestamp: reads,
        value: [
          {
            id: "qemu/100",
            type: "qemu",
            status: reads > 2 ? "running" : "stopped",
            raw: {},
          },
        ],
      },
    ];
  });
  const iterator = events.watch({ interval: 10 });
  assert.equal(reads, 0);
  const first = await iterator.next();
  assert.equal(first.value.type, "cluster-unavailable");
  const recovery = await iterator.next();
  assert.equal(recovery.value.type, "cluster-available");
  assert.equal(recovery.value.cluster, "a");
  assert.equal(recovery.value.provenance, "inferred");
  const second = await iterator.next();
  assert.equal(second.value.type, "status-changed");
  assert.equal(second.value.provenance, "inferred");
  await iterator.return();
  assert.equal((await iterator.next()).done, true);
  assert.equal(reads, 3);
});
test("events early return aborts an ignored read and overlapping next is rejected", async () => {
  const iterator = new InfrastructureEvents(() => new Promise(() => {})).watch({
    interval: 10,
  });
  const pending = iterator.next();
  await assert.rejects(iterator.next(), { code: "capacity" });
  await iterator.return();
  assert.equal((await pending).done, true);
});

test("source outages retain prior config baselines and do not generate false missing resources", async () => {
  let reads = 0;
  const iterator = new InfrastructureEvents(async () => {
    reads += 1;
    if (reads === 2) {
      return [
        {
          cluster: "a",
          available: true,
          timestamp: 2,
          value: [],
          unavailableScopes: ["configuration:qemu/100"],
        },
      ];
    }
    return [
      {
        cluster: "a",
        available: true,
        timestamp: reads,
        value: [
          {
            id: "configuration:qemu/100",
            type: "qemu",
            kind: "configuration",
            scope: "configuration:qemu/100",
            revision: reads === 1 ? "a" : "b",
            raw: { private: "secret" },
          },
        ],
      },
    ];
  }).watch({ interval: 10 });
  const outage = await iterator.next();
  assert.equal(outage.value.type, "source-unavailable");
  const recovered = await iterator.next();
  assert.equal(recovered.value.type, "configuration-changed");
  assert.ok(!JSON.stringify(recovered).includes("secret"));
  await iterator.return();
});

test("empty cluster inventories cannot grow subscription state without a bound", async () => {
  let reads = 0;
  const iterator = new InfrastructureEvents(async () => {
    reads += 1;
    return Array.from({ length: 10001 }, (_, index) => ({
      cluster: `cluster-${index}`,
      timestamp: 1,
      available: true,
      value: [],
    }));
  }).watch({ interval: 10 });
  await assert.rejects(iterator.next(), { code: "capacity" });
  assert.equal(reads, 1);
  assert.equal((await iterator.next()).done, true);
  await iterator.return();
});
