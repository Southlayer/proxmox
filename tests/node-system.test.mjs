import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

// Explicit host mutations are tested against local contracts only.
test("node administration preserves native power acknowledgements and service tasks", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Returns endpoint-specific native shapes without touching a host. */ async request(
        request,
      ) {
        calls.push(request);
        const last = request.path.at(-1);
        if (request.path.includes("services") && request.method === "POST") {
          return "UPID:pve01:00000001:00000001:65000000:srvstart:ssh:sdk@pve:";
        }
        if (request.method !== "GET") {
          return null;
        }
        if (last === "time") {
          return { timezone: "UTC", time: 1700000000, localtime: 1700000000 };
        }
        if (last === "journal") {
          return ["fixture", { message: "structured fixture" }];
        }
        if (
          ["services", "syslog", "nodes", "capabilities", "update"].includes(
            last,
          )
        ) {
          return [];
        }
        return {};
      },
    },
  });
  try {
    const system = client.nodes.get("pve01").system;
    assert.equal(calls.length, 0);
    assert.equal((await system.time()).timezone, "UTC");
    await system.configureDNS({
      search: "internal.example",
      dns1: "2001:db8::1",
    });
    assert.equal(calls.at(-1).parameters.dns1, "2001:db8::1");
    assert.throws(
      () =>
        system.configureDNS({ search: "internal.example", dns1: "not-an-ip" }),
      { code: "validation" },
    );
    assert.equal(
      (await system.services.action("ssh", "restart")).node,
      "pve01",
    );
    await system.logs();
    assert.equal(calls.at(-1).parameters.limit, 100);
    await system.journal({ structured: true });
    assert.equal(calls.at(-1).responseFormat, "native-json");
    assert.equal(calls.at(-1).parameters.lastentries, 100);
    await assert.rejects(
      system.journal({ since: 1, startcursor: "conflict" }),
      { code: "validation" },
    );
    assert.throws(() => system.power("reboot", {}), { code: "validation" });
    assert.equal(await system.power("shutdown", { confirm: true }), null);
    assert.equal(calls.at(-1).parameters.command, "shutdown");
    assert.equal(calls.at(-1).parameters.confirm, undefined);
    await client.cluster.membership();
    assert.deepEqual(calls.at(-1).path, ["cluster", "config", "nodes"]);
    await client.cluster.configuration();
    assert.deepEqual(calls.at(-1).path, ["cluster", "config", "totem"]);
  } finally {
    await client.close();
  }
});
