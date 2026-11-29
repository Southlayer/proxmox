import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
test("pools use modern nested queries and preserve explicit membership semantics", async () => {
  const calls = [];
  let value = null;
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures native contracts without network. */ async request(request) {
        calls.push(request);
        return value;
      },
    },
  });
  const pool = client.pools.get("production/web");
  assert.equal(calls.length, 0);
  value = [
    { poolid: "production/web", members: [{ type: "qemu", vmid: 105 }] },
  ];
  assert.equal((await pool.members.list())[0].vmid, 105);
  assert.equal(calls.at(-1).parameters.poolid, "production/web");
  value = null;
  await pool.configure({
    vms: [105, 200],
    storage: ["local"],
    delete: false,
    allowMove: false,
  });
  assert.equal(calls.at(-1).parameters.vms, "105,200");
  assert.equal(calls.at(-1).parameters["allow-move"], false);
  await pool.delete();
  assert.equal(calls.at(-1).method, "DELETE");
  assert.throws(() => client.pools.get("a/b/c/d"), { code: "validation" });
  await client.close();
});
