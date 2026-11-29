import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

// Native acknowledgements deliberately stay null rather than fabricated remote tasks.
test("replication preserves target volumes by default and schedules without inventing tasks", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Records local requests and acknowledges native configuration writes. */
      async request(request) {
        calls.push(request);
        return null;
      },
    },
  });
  try {
    const job = client.replication.get("200-0");
    assert.equal(calls.length, 0);
    assert.equal(
      await client.replication.create("200-0", "pve02", {
        rate: 10,
        disable: false,
      }),
      null,
    );
    assert.equal(calls.at(-1).parameters.type, "local");
    assert.equal(calls.at(-1).parameters.disable, false);
    await job.disable({ digest: "a".repeat(40) });
    assert.equal(calls.at(-1).parameters.disable, true);
    await job.enable();
    assert.equal(calls.at(-1).parameters.disable, false);
    assert.equal(await job.scheduleNow("pve01"), null);
    assert.deepEqual(calls.at(-1).path, [
      "nodes",
      "pve01",
      "replication",
      "200-0",
      "schedule_now",
    ]);
    await job.delete();
    assert.equal(calls.at(-1).parameters.keep, true);
    await job.delete({ removeTargetVolumes: true });
    assert.equal(calls.at(-1).parameters.keep, false);
    assert.throws(() => client.replication.get("200-../bad"), {
      code: "validation",
    });
    assert.throws(
      () => client.replication.create("200-0", "pve02", { rate: 0 }),
      { code: "validation" },
    );
    assert.throws(() => job.configure({ target: "pve03" }), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});

// Native timestamps and failure counts have explicit zero/absence semantics.
test("replication observations retain synchronization evidence without fake task completion", async () => {
  const { ReplicationJob } = await import("../dist/index.js");
  const raw = {
    last_sync: 0,
    last_try: 123,
    next_sync: 456,
    fail_count: 2,
    duration: 1.5,
    error: "caller-owned fixture evidence",
  };
  const job = new ReplicationJob(
    {
      /** Supplies local native state only. */ async get() {
        return raw;
      },
    },
    "200-0",
  );
  const observation = await job.observation("pve01");
  assert.equal(observation.lastSuccessfulStart, 0);
  assert.equal(observation.durationSeconds, 1.5);
  assert.equal(observation.consecutiveFailures, 2);
  assert.equal(observation.pid, undefined);
  raw.fail_count = 9;
  assert.equal(observation.raw.fail_count, 2);
});
