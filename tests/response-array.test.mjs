import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

test("native storage lists preserve names instead of leaking Array.map indices into optional parser arguments", async () => {
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Returns multiple real native identities to catch index-dependent parsing. */
      async request() {
        return [
          { storage: "local", type: "dir", content: "iso,vztmpl" },
          { storage: "shared", type: "rbd", content: "images", shared: 1 },
        ];
      },
    },
  });
  try {
    const values = await client.nodes.get("pve01").storage.list();
    assert.deepEqual(
      values.map((value) => value.id),
      ["local", "shared"],
    );
    assert.equal(values[1].shared, true);
  } finally {
    await client.close();
  }
});
