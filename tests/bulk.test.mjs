import test from "node:test";
import assert from "node:assert/strict";
import { Bulk } from "../dist/resources/bulk/index.js";

test("bulk bounds concurrency and returns stable per-input partial outcomes", async () => {
  let active = 0;
  let maximum = 0;
  const results = await new Bulk().execute(
    [1, 2, 3, 4],
    async (value) => {
      active += 1;
      maximum = Math.max(maximum, active);
      await new Promise((resolve) => setImmediate(resolve));
      active -= 1;
      if (value === 2) {
        throw new Error("secret");
      }
      return value * 2;
    },
    { concurrency: 2 },
  );
  assert.equal(maximum, 2);
  assert.deepEqual(
    results.map((result) => result.index),
    [0, 1, 2, 3],
  );
  assert.equal(results[1].status, "rejected");
  assert.equal(results[1].outcomeUnknown, true);
  assert.ok(!JSON.stringify(results).includes("secret"));
});
test("bulk fail-fast and cancellation never submit queued resources", async () => {
  let calls = 0;
  const results = await new Bulk().execute(
    [1, 2, 3],
    async () => {
      calls += 1;
      throw new Error();
    },
    { concurrency: 1, failFast: true },
  );
  assert.equal(calls, 1);
  assert.equal(results[2].status, "skipped");
  const controller = new AbortController();
  controller.abort();
  assert.equal(
    (
      await new Bulk().execute(
        [1],
        async () => {
          calls += 1;
        },
        { signal: controller.signal },
      )
    )[0].status,
    "skipped",
  );
  assert.equal(calls, 1);
  await assert.rejects(
    new Bulk().execute([], async () => {}, { concurrency: 0 }),
    { code: "validation" },
  );
});
