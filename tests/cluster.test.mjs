import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth, ProxmoxResponseError } from "../dist/index.js";

/** Creates a deterministic authenticated boundary recording request contracts. */
function clusterFixture() {
  const calls = [];
  const responses = new Map([
    ["version", { version: "fixture", release: "fixture", repoid: "fixture" }],
    [
      "cluster/status",
      [{ type: "cluster", id: "cluster", name: "lab", quorate: 0, nodes: 2 }],
    ],
    [
      "cluster/resources",
      [
        {
          id: "qemu/100",
          type: "qemu",
          vmid: 100,
          node: "pve01",
          cpu: 0,
          mem: 0,
        },
        { id: "lxc/101", type: "lxc", vmid: 101, node: "pve02" },
      ],
    ],
    ["cluster/nextid", 100],
  ]);
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns one sanitized endpoint response without remote access. */
      async request(options) {
        calls.push(options);
        return responses.get(options.path.join("/"));
      },
    },
  });
  return { client, calls, responses };
}

// Handles stay synchronous and idle until an explicit resource method is called.
test("typed cluster discovery uses native endpoints without hidden node probes", async () => {
  const { client, calls } = clusterFixture();
  assert.equal(client.cluster, client.cluster);
  assert.equal(calls.length, 0);
  assert.equal((await client.version()).version, "fixture");
  assert.equal((await client.cluster.status())[0].quorate, false);
  const resources = await client.cluster.guests();
  assert.equal(resources[0].cpu, 0);
  assert.equal(resources[0].mem, 0);
  assert.equal(resources[1].cpu, undefined);
  assert.deepEqual(calls.at(-1).parameters, { type: "vm" });
  assert.equal((await client.cluster.findGuest(101)).node, "pve02");
  assert.equal(await client.cluster.findGuest(999), undefined);
  await client.close();
});

// Availability is a server assertion, not a reservation or a visibility-based inference.
test("VMID discovery validates bounds and sends the candidate to nextid", async () => {
  const { client, calls } = clusterFixture();
  assert.equal(await client.cluster.nextVmid(), 100);
  assert.equal(await client.cluster.assertVmidAvailable(100), 100);
  assert.deepEqual(calls.at(-1).parameters, { vmid: 100 });
  for (const value of [0, 99, 1e9, NaN, 100.5, "100"]) {
    await assert.rejects(client.cluster.assertVmidAvailable(value), {
      code: "validation",
    });
  }
  await client.close();
});

// Malformed external data must never be exposed through asserted public types.
test("cluster response validators reject malformed data and invalid filters", async () => {
  const { client, responses } = clusterFixture();
  responses.set("cluster/resources", [
    { id: "qemu/100", type: "qemu", mem: "unsafe" },
  ]);
  await assert.rejects(client.cluster.resources(), ProxmoxResponseError);
  await assert.rejects(client.cluster.resources({ type: "qemu" }), {
    code: "validation",
  });
  responses.set("cluster/status", [
    { id: "cluster", name: "lab", type: "invalid" },
  ]);
  await assert.rejects(client.cluster.status(), ProxmoxResponseError);
  responses.set("version", null);
  await assert.rejects(client.version(), ProxmoxResponseError);
  responses.set("cluster/nextid", "100");
  await assert.rejects(client.cluster.nextVmid(), ProxmoxResponseError);
  await client.close();
});
