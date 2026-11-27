import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth, ProxmoxResponseError } from "../dist/index.js";

/** Native host fixture; byte counts and zero values must remain unchanged. */
function nodeFixture() {
  const calls = [];
  const status = {
    uptime: 0,
    idle: 0,
    cpu: 0,
    cpuinfo: { cores: 4, cpus: 8, sockets: 1, model: "fixture CPU" },
    memory: { free: 0, total: 4096, used: 4096, available: 0 },
    "current-kernel": { sysname: "Linux", machine: "fixture" },
  };
  const nodes = [
    { node: "pve01", status: "online", cpu: 0 },
    { node: "pve02", status: "offline" },
  ];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Records native node reads without reaching a host. */
      async request(options) {
        calls.push(options);
        return options.path.length === 1 ? nodes : status;
      },
    },
  });
  return { client, calls, nodes, status };
}

// Repeated handle creation/access is synchronous and never triggers network traffic.
test("node collection and handles stay lazy with typed native status", async () => {
  const { client, calls } = nodeFixture();
  const node = client.nodes.get("pve01");
  assert.equal(client.nodes, client.nodes);
  assert.equal(calls.length, 0);
  assert.equal((await client.nodes.list())[1].cpu, undefined);
  assert.equal((await node.info()).node, "pve01");
  const status = await node.status();
  assert.equal(status.cpu, 0);
  assert.equal(status.memory.available, 0);
  assert.equal(status.uptime, 0);
  assert.equal((await node.hardware()).cpus, 8);
  assert.deepEqual(calls.at(-1).path, ["nodes", "pve01", "status"]);
  await client.close();
  await assert.rejects(node.status(), { code: "closed" });
});

// JavaScript identifiers and malformed external status are rejected without assertions.
test("node validation and caller cancellation retain foundation guarantees", async () => {
  const { client, calls, status } = nodeFixture();
  for (const name of ["../pve01", "pve/01", "", null, 12, "-node"]) {
    assert.throws(() => client.nodes.get(name), { code: "validation" });
  }
  await assert.rejects(client.nodes.list({ signal: AbortSignal.abort() }), {
    code: "cancelled",
  });
  assert.equal(calls.length, 0);
  status.cpuinfo.model = 42;
  await assert.rejects(
    client.nodes.get("pve01").status(),
    ProxmoxResponseError,
  );
  await client.close();
});
