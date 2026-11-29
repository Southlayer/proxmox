import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

// Gaps and zero are independent evidence, never interchangeable default values.
test("RRD scopes preserve native gaps, zero, timestamps and aggregation", async () => {
  const calls = [];
  let data = [{ time: 123, cpu: 0, mem: null }];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Returns a local historical series without monitoring timers. */
      async request(request) {
        calls.push(request);
        return data;
      },
    },
  });
  try {
    const node = client.nodes.get("pve01");
    const scopes = [
      node.metrics,
      node.qemu.get(100).metrics,
      node.lxc.get(200).metrics,
      node.storage.get("local").metrics,
    ];
    assert.equal(calls.length, 0);
    for (const metrics of scopes) {
      const points = await metrics.rrd({
        timeframe: "hour",
        aggregation: "average",
      });
      assert.equal(points[0].cpu, 0);
      assert.equal(points[0].mem, null);
      assert.equal(points[0].diskread, undefined);
      assert.equal(calls.at(-1).parameters.cf, "AVERAGE");
      assert.equal(
        Object.hasOwn(calls.at(-1).parameters, "aggregation"),
        false,
      );
      assert.equal(calls.at(-1).path.at(-1), "rrddata");
    }
    await node.metrics.rrd({ timeframe: "decade", aggregation: "max" });
    assert.equal(calls.at(-1).parameters.cf, "MAX");
    await assert.rejects(
      node.lxc.get(200).metrics.rrd({ timeframe: "decade" }),
      { code: "validation" },
    );
    await assert.rejects(node.metrics.rrd({}), { code: "validation" });
    data = [{ time: 123, cpu: "0" }];
    await assert.rejects(node.metrics.rrd({ timeframe: "hour" }), {
      code: "response",
    });
  } finally {
    await client.close();
  }
});
