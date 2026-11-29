import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../../dist/index.js";
import { integrationConfig } from "./config.mjs";

const config = integrationConfig(process.env);
// The opt-in is evaluated before client construction, so default execution has no network side effects.
test(
  "authorized disposable lab: discovery and historical metrics",
  { skip: !config },
  async () => {
    const client = new ProxmoxClient({
      endpoint: config.endpoint,
      auth: auth.token({ id: config.id, secret: config.secret }),
    });
    try {
      assert.equal(typeof (await client.version()).version, "string");
      assert.ok(Array.isArray(await client.nodes.list()));
      assert.ok(Array.isArray(await client.qemu.list()));
      assert.ok(Array.isArray(await client.lxc.list()));
      const node = client.nodes.get(config.node);
      await node.status();
      assert.ok(Array.isArray(await node.metrics.rrd({ timeframe: "hour" })));
    } finally {
      await client.close();
    }
  },
);
