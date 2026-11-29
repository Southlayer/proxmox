import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";
test("native metric destinations preserve schema, disabled values and secret boundaries", async () => {
  const calls = [];
  let value = null;
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures native requests without contacting an external system. */ async request(
        request,
      ) {
        calls.push(request);
        return value;
      },
    },
  });
  assert.equal(calls.length, 0);
  await client.metricServers.create("influx", {
    type: "influxdb",
    server: "metrics.invalid",
    port: 8086,
    influxdbproto: "https",
    token: "one-time-secret",
    disable: false,
    "verify-certificate": true,
  });
  assert.equal(calls.at(-1).method, "POST");
  assert.equal(calls.at(-1).parameters.disable, false);
  assert.equal(calls.at(-1).parameters["verify-certificate"], true);
  await client.metricServers
    .get("graphite")
    .configure("graphite", { timeout: 0, proto: "tcp" });
  assert.equal(calls.at(-1).parameters.timeout, 0);
  value = {
    type: "influxdb",
    token: "do-not-expose",
    server: "metrics.invalid",
  };
  assert.ok(
    !JSON.stringify(await client.metricServers.get("influx").info()).includes(
      "do-not-expose",
    ),
  );
  assert.throws(
    () =>
      client.metricServers.create("bad", { type: "influxdb", server: "host" }),
    { code: "validation" },
  );
  assert.throws(() => client.metricServers.get("bad/path"), {
    code: "validation",
  });
  await client.close();
});
