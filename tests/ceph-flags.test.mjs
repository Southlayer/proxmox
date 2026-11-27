import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
const upid = "UPID:pve01:00000001:00000001:65000000:cephsetflags::sdk@pve:";
/** Captures cluster flag contracts without suppressing real recovery, I/O or scrubbing. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Supplies queued native acknowledgement/state values. */
      async request(options) {
        calls.push(options);
        return responses.shift();
      },
    },
  });
  return { client, calls, flags: client.nodes.get("pve01").ceph.flags };
}

test("cluster flags are lazy and single versus bulk mutations retain native null/task contracts", async () => {
  const { client, flags, calls } = fixture([
    [{ name: "noout", description: "prevent automatic out", value: 0 }],
    1,
    null,
    upid,
  ]);
  try {
    assert.equal(calls.length, 0);
    assert.equal((await flags.list())[0].value, false);
    assert.equal(await flags.status("noout"), true);
    assert.equal(await flags.set("noout", false), undefined);
    assert.equal(
      (await flags.update({ noout: true, "nodeep-scrub": false })).info.upid,
      upid,
    );
    assert.deepEqual(calls[2].path, ["cluster", "ceph", "flags", "noout"]);
    assert.deepEqual(calls[2].parameters, { value: false });
    assert.deepEqual(calls[3].parameters, {
      noout: true,
      "nodeep-scrub": false,
    });
    assert.equal(calls.length, 4);
  } finally {
    await client.close();
  }
});

test("flag validation rejects empty policies, unknown controls, coercion and path injection before mutation", async () => {
  const { client, flags, calls } = fixture();
  try {
    for (const changes of [
      null,
      {},
      { noout: 1 },
      { unknown: true },
      { "../noout": true },
    ]) {
      await assert.rejects(flags.update(changes), { code: "validation" });
    }
    await assert.rejects(flags.set("noout", undefined), { code: "validation" });
    await assert.rejects(flags.set("../noout", true), { code: "validation" });
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("flag malformed outcomes, local cancellation and shutdown never trigger restoration writes", async () => {
  const { client, flags, calls } = fixture([
    {},
    { sensitive: "native" },
    "not-a-task",
  ]);
  try {
    await assert.rejects(flags.status("noout"), { code: "response" });
    await assert.rejects(flags.set("noout", true), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(flags.update({ noout: true }), {
      code: "response",
      outcomeUnknown: true,
    });
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(
      flags.set("noout", false, { signal: controller.signal }),
      { code: "cancelled" },
    );
    await client.close();
    await assert.rejects(flags.status("noout"), { code: "closed" });
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});
