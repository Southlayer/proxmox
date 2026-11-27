import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth, ProxmoxConnectionError } from "../dist/index.js";
import { nativeTaskStatus } from "./task-fixture.mjs";

/** Native reloadnetworkall parent; child tasks cannot be inferred from unrelated history. */
const UPID =
  "UPID:pve01:00000001:00000002:00000003:reloadnetworkall::root@pam:";
/** Controlled native parent and current node responses; never applies real configuration. */
function fixture() {
  const calls = [];
  const state = {
    logs: [
      "pve01: reloading network config",
      "pve02: reloading network config",
    ],
    total: 2,
    nodeFailure: false,
  };
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Only parent status/logs and node zone-status contracts are modeled. */
      async request(options) {
        calls.push(options);
        if (options.path.at(-1) === "status") {
          return nativeTaskStatus(UPID, "stopped", "OK");
        }
        if (options.path.at(-1) === "log") {
          return {
            data: state.logs.map((t, index) => ({ n: index + 1, t })),
            total: state.total,
          };
        }
        if (options.path[1] === "pve02" && state.nodeFailure) {
          throw new ProxmoxConnectionError();
        }
        return [
          {
            zone: "private",
            status: options.path[1] === "pve01" ? "available" : "pending",
          },
        ];
      },
    },
  });
  return { client, state, calls };
}
test("apply verification separates successful parent from partial current node state", async () => {
  const { client, calls } = fixture();
  try {
    const evidence = await client.sdn.verifyApply(UPID, { zones: ["private"] });
    assert.equal(evidence.parent.state, "succeeded");
    assert.equal(evidence.attemptsComplete, true);
    assert.deepEqual(evidence.attemptedNodes, ["pve01", "pve02"]);
    assert.equal(evidence.partial, true);
    assert.deepEqual(
      evidence.nodes.map((node) => node.state),
      ["available", "pending"],
    );
    assert.ok(evidence.nodes.every((node) => node.workerResult === "unknown"));
    assert.equal(calls.length, 4);
    assert.ok(calls.every((call) => call.path.at(-1) !== "tasks"));
  } finally {
    await client.close();
  }
});
test("missing zones, observation failures and incomplete logs never imply deployment success", async () => {
  const { client, state } = fixture();
  try {
    state.total = 1001;
    state.nodeFailure = true;
    const evidence = await client.sdn.verifyApply(client.tasks.fromUPID(UPID), {
      nodes: ["pve01", "pve02"],
      zones: ["missing"],
    });
    assert.equal(evidence.attemptsComplete, false);
    assert.equal(evidence.nodes[0].state, "unknown");
    assert.equal(evidence.nodes[1].state, "unavailable");
    assert.equal(evidence.nodes[1].errorCode, "connection");
    assert.equal(evidence.nodes[1].workerResult, "unknown");
  } finally {
    await client.close();
  }
});
test("apply evidence validates input, preserves cancellation and observes selected nodes only", async () => {
  const { client, calls } = fixture();
  try {
    await assert.rejects(client.sdn.verifyApply(null), { code: "validation" });
    await assert.rejects(client.sdn.verifyApply(UPID, { nodes: ["../host"] }), {
      code: "validation",
    });
    await assert.rejects(
      client.sdn.verifyApply(UPID, { signal: AbortSignal.abort() }),
      { code: "cancelled" },
    );
    assert.equal(calls.length, 0);
    const evidence = await client.sdn.verifyApply(UPID, { nodes: ["pve01"] });
    assert.equal(evidence.nodes.length, 1);
    assert.equal(calls.length, 3);
  } finally {
    await client.close();
  }
});
