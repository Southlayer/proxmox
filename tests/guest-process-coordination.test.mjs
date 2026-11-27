import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

/** Creates a controlled native reaping-response boundary with no live guest access. */
function fixture() {
  const calls = [];
  const state = { response: { exited: 1, exitcode: 0 }, pending: undefined };
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Captures native reads and optionally defers terminal evidence. */
      async request(options) {
        calls.push(options);
        if (state.pending) {
          return state.pending;
        }
        return typeof state.response === "function"
          ? state.response(options)
          : state.response;
      },
    },
  });
  return {
    client,
    agent: client.nodes.get("pve01").qemu.get(103).agent,
    calls,
    state,
  };
}
test("concurrent status/wait/watch calls and restored handles share one reaping response", async () => {
  const { client, agent, calls, state } = fixture();
  let finish;
  state.pending = new Promise((resolve) => {
    finish = resolve;
  });
  try {
    const first = agent.fromPID(42);
    const second = agent.fromPID(42);
    const watch = first.watch({ intervalMs: 1 });
    const watching = watch.next();
    const waitOne = first.wait({ intervalMs: 1 });
    const waitTwo = second.wait({ intervalMs: 1 });
    const direct = second.status();
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(calls.length, 1);
    finish({ exited: 1, exitcode: 0, "out-data": "retained" });
    assert.equal((await watching).value.stdout, "retained");
    assert.equal((await waitOne).stdout, "retained");
    assert.equal((await waitTwo).stdout, "retained");
    (await direct).raw.changed = true;
    const retained = await agent.fromPID(42).status();
    assert.equal(retained.raw.changed, undefined);
    assert.equal(calls.length, 1);
    await watch.return();
  } finally {
    await client.close();
  }
});
test("subscriber abort cannot cancel another reader or lose terminal evidence", async () => {
  const { client, agent, calls, state } = fixture();
  let finish;
  state.pending = new Promise((resolve) => {
    finish = resolve;
  });
  try {
    const controller = new AbortController();
    const cancelled = agent.fromPID(1).status({ signal: controller.signal });
    const waiting = agent.fromPID(1).wait();
    controller.abort();
    await assert.rejects(cancelled, { code: "cancelled" });
    finish({ exited: 1, exitcode: 0 });
    assert.equal((await waiting).exitCode, 0);
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});
test("retention is bounded and release invalidates all handles without remote termination", async () => {
  const { client, agent, calls } = fixture();
  try {
    const handles = Array.from({ length: 32 }, (_, index) =>
      agent.fromPID(index + 1),
    );
    await handles[0].status();
    await assert.rejects(agent.spawn("echo"), { code: "capacity" });
    assert.equal(calls.length, 1);
    const same = agent.fromPID(1);
    handles[0].release();
    await assert.rejects(same.status(), { code: "guest-process-stale" });
    agent.fromPID(33);
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});
test("explicit new spawn with reused PID invalidates previous generation", async () => {
  const { client, agent, state } = fixture();
  try {
    const old = agent.fromPID(7);
    await old.status();
    state.response = { pid: 7 };
    const current = await agent.spawn("echo");
    await assert.rejects(old.status(), { code: "guest-process-stale" });
    state.response = { exited: 1, exitcode: 2 };
    assert.equal((await current.wait()).exitCode, 2);
  } finally {
    await client.close();
  }
});
test("shutdown clears retained results and aborts shared native observers", async () => {
  const { client, agent, state } = fixture();
  state.pending = new Promise(() => {});
  const process = agent.fromPID(1);
  const first = process.status();
  const second = process.wait();
  await client.close();
  await assert.rejects(first, { code: "closed" });
  await assert.rejects(second, { code: "closed" });
});

test(
  "exec overall deadline includes unacknowledged submission and preserves ambiguity",
  { timeout: 1000 },
  async () => {
    const { client, agent, state, calls } = fixture();
    state.pending = new Promise(() => {});
    try {
      await assert.rejects(
        agent.exec("echo", [], { timeoutMs: 10 }),
        (error) => {
          assert.equal(error.code, "timeout");
          assert.equal(error.outcomeUnknown, true);
          assert.equal(error.pid, undefined);
          return true;
        },
      );
      assert.equal(calls.length, 1);
      assert.equal(calls[0].method, "POST");
    } finally {
      await client.close();
    }
  },
);
test(
  "exec deadline after acknowledgement exposes PID and never kills remote execution",
  { timeout: 1000 },
  async () => {
    const { client, agent, state, calls } = fixture();
    state.response = (options) =>
      options.path.at(-1) === "exec" ? { pid: 42 } : { exited: 0 };
    try {
      await assert.rejects(
        agent.exec("echo", [], { timeoutMs: 10, intervalMs: 1 }),
        (error) => {
          assert.equal(error.code, "timeout");
          assert.equal(error.pid, 42);
          assert.equal(error.outcomeUnknown, false);
          return true;
        },
      );
      assert.ok(
        calls.every((call) => call.method === "POST" || call.method === "GET"),
      );
    } finally {
      await client.close();
    }
  },
);
