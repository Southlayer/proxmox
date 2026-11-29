import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

// Acknowledgements are deliberately not UPIDs, exposing accidental task wrapping.
test("HA keeps native orchestration acknowledgements and desired state explicit", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures local policy requests without executing cluster operations. */
      async request(request) {
        calls.push(request);
        return null;
      },
    },
  });
  try {
    const resource = client.ha.resources.get("ct:200");
    assert.equal(calls.length, 0);
    assert.equal(
      await client.ha.resources.create("ct:200", {
        state: "stopped",
        max_restart: 0,
      }),
      null,
    );
    assert.equal(calls.at(-1).parameters.sid, "ct:200");
    assert.equal(calls.at(-1).parameters.max_restart, 0);
    await resource.configure(
      { state: "disabled", failback: false },
      { digest: "a".repeat(40) },
    );
    assert.equal(calls.at(-1).parameters.failback, false);
    assert.equal(await resource.migrate("pve02"), null);
    assert.deepEqual(calls.at(-1).path, [
      "cluster",
      "ha",
      "resources",
      "ct:200",
      "migrate",
    ]);
    await resource.relocate("pve02");
    await client.ha.maintenance("pve01", true);
    assert.equal(calls.at(-1).parameters["maintenance-mode"], "enable");
    await client.ha.rules.create("separate", {
      type: "resource-affinity",
      affinity: "negative",
      resources: "vm:100,ct:200",
    });
    assert.equal(calls.at(-1).parameters.type, "resource-affinity");
    assert.throws(() => client.ha.resources.get("200"), { code: "validation" });
    assert.throws(
      () =>
        client.ha.rules.create("bad", {
          type: "resource-affinity",
          resources: "ct:200",
          nodes: "pve01",
        }),
      { code: "validation" },
    );
    await resource.delete();
    assert.equal(calls.at(-1).method, "DELETE");
  } finally {
    await client.close();
  }
});

// Source update_rule discards disable=false; deletion of the persisted key is necessary to re-enable.
test("HA legacy groups and rule lifecycle preserve native concurrency and re-enable behavior", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Acknowledges local policy writes without native scheduling. */ async request(
        request,
      ) {
        calls.push(request);
        return null;
      },
    },
  });
  try {
    await client.ha.groups.create("legacy", {
      nodes: "pve01:2,pve02:1",
      restricted: true,
    });
    assert.equal(calls.at(-1).parameters.group, "legacy");
    await client.ha.groups.configure(
      "legacy",
      { nofailback: false },
      { digest: "a".repeat(40) },
    );
    assert.equal(calls.at(-1).parameters.nofailback, false);
    await client.ha.rules.configure(
      "separate",
      { disable: false },
      { digest: "a".repeat(40) },
    );
    assert.equal(calls.at(-1).parameters.delete, "disable");
    assert.equal(calls.at(-1).parameters.disable, undefined);
    await client.ha.rules.delete("separate");
    assert.equal(calls.at(-1).method, "DELETE");
    await client.ha.groups.delete("legacy");
    assert.equal(calls.at(-1).method, "DELETE");
  } finally {
    await client.close();
  }
});
