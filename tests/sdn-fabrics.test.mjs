import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
test("native Fabrics preserve pending boundaries, arrays and native lock/digest controls", async () => {
  const calls = [];
  let response = null;
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures contracts without applying or configuring real networks. */ async request(
        request,
      ) {
        calls.push(request);
        return response;
      },
    },
  });
  const fabric = client.sdn.fabrics.get("mesh-01");
  assert.equal(calls.length, 0);
  await client.sdn.fabrics.create(
    "mesh-01",
    { protocol: "openfabric", ip_prefix: "10.0.0.0/24", hello_interval: 1 },
    {
      digest: "a".repeat(40),
      lockToken: "12345678-1234-1234-1234-123456789abc",
    },
  );
  assert.deepEqual(calls.at(-1).path, ["cluster", "sdn", "fabrics", "fabric"]);
  assert.equal(
    calls.at(-1).parameters["lock-token"],
    "12345678-1234-1234-1234-123456789abc",
  );
  await fabric.nodes.create("pve01", {
    protocol: "openfabric",
    ip: "10.0.0.1",
    interfaces: ["name=eno1", "name=eno2"],
  });
  assert.deepEqual(calls.at(-1).parameters.interfaces, [
    "name=eno1",
    "name=eno2",
  ]);
  assert.deepEqual(calls.at(-1).path, [
    "cluster",
    "sdn",
    "fabrics",
    "node",
    "mesh-01",
  ]);
  await fabric.configure(
    { protocol: "openfabric" },
    { delete: ["hello_interval"] },
  );
  assert.deepEqual(calls.at(-1).parameters.delete, ["hello_interval"]);
  response = [];
  await client.sdn.fabrics.list({ pending: true });
  assert.equal(calls.at(-1).parameters.pending, true);
  assert.throws(() => client.sdn.fabrics.get("bad_id"), { code: "validation" });
  await assert.rejects(
    client.sdn.fabrics.list({ running: true, pending: true }),
    { code: "validation" },
  );
  assert.throws(() => fabric.delete({ digest: "a".repeat(40) }), {
    code: "validation",
  });
  assert.ok(
    !calls.some(
      (call) =>
        JSON.stringify(call.path) === JSON.stringify(["cluster", "sdn"]) &&
        call.method === "PUT",
    ),
  );
  await client.close();
});
