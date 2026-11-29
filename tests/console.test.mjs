import { test } from "node:test";
import assert from "node:assert/strict";
import { inspect } from "node:util";
import { ProxmoxClient, auth } from "../dist/index.js";

// Local descriptors exercise credentials without any actual WebSocket or PVE connection.
test("console tickets stay private until explicitly revealed and close drops references", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Supplies native proxy fields and records serialized paths only. */
      async request(request) {
        calls.push(request);
        return {
          user: "sdk@pve!test",
          ticket: "sensitive-console-ticket",
          password: "sensitive-vnc-password",
          port: 5901,
          upid: "worker",
          cert: "sensitive-cert",
        };
      },
    },
  });
  try {
    const vm = client.nodes.get("pve01").qemu.get(100);
    assert.equal(calls.length, 0);
    const session = await vm.console.vnc();
    assert.equal(calls[0].parameters.websocket, true);
    assert.ok(!JSON.stringify(session).includes("sensitive"));
    assert.ok(!inspect(session).includes("sensitive"));
    const connection = session.websocket();
    assert.deepEqual(connection.path, [
      "nodes",
      "pve01",
      "qemu",
      "100",
      "vncwebsocket",
    ]);
    assert.equal(connection.parameters.vncticket, "sensitive-console-ticket");
    connection.path[0] = "changed";
    assert.equal(session.websocket().path[0], "nodes");
    session.close();
    session.close();
    assert.throws(() => session.credentials(), { code: "unsupported" });
    await vm.console.terminal({ serial: "serial0" });
    assert.equal(calls.at(-1).parameters.serial, "serial0");
    await client.nodes.get("pve01").lxc.get(200).console.terminal();
    await client.nodes.get("pve01").console.terminal();
    await assert.rejects(client.nodes.get("pve01").console.vnc(), {
      code: "unsupported",
    });
    const count = calls.length;
    await assert.rejects(
      client.nodes
        .get("pve01")
        .lxc.get(200)
        .console.terminal({ serial: "serial0" }),
      { code: "validation" },
    );
    assert.equal(calls.length, count);
  } finally {
    await client.close();
  }
});

// A malformed creation response cannot establish whether the native worker started.
test("malformed console descriptors retain unknown remote write outcome", async () => {
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Models a truncated successful worker response without exposing its sensitive payload. */
      async request() {
        return { ticket: "sensitive-invalid-response", port: 5901 };
      },
    },
  });
  try {
    await assert.rejects(
      client.nodes.get("pve01").qemu.get(100).console.vnc(),
      (error) => {
        assert.equal(error.code, "response");
        assert.equal(error.outcomeUnknown, true);
        assert.ok(!JSON.stringify(error).includes("sensitive"));
        return true;
      },
    );
  } finally {
    await client.close();
  }
});
