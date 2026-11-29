import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth, diffConfiguration } from "../dist/index.js";

test("configuration comparison preserves omitted fields and native scalar equivalence", () => {
  const result = diffConfiguration(
    { cores: "4", onboot: 1, memory: 8192 },
    { cores: 4, onboot: true },
  );
  assert.ok(result.every((change) => change.kind === "unchanged"));
  assert.equal(result.length, 2);
  assert.throws(() => diffConfiguration({ scsi0: "disk" }, {}, ["scsi0"]), {
    code: "validation",
  });
  assert.equal(
    diffConfiguration({ description: "old" }, {}, ["description"])[0].kind,
    "removed",
  );
});
test("QEMU plans pin client identity and digest and prevent replay after submission", async () => {
  let digest = "a".repeat(40);
  let writes = 0;
  /** Provides a native config envelope boundary without live requests. */
  function makeClient() {
    return new ProxmoxClient({
      endpoint: "https://pve.invalid",
      auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
      transport: {
        /** Returns desired configuration or a native synchronous acknowledgement. */ async request(
          request,
        ) {
          if (request.method === "GET") {
            return { digest, cores: 2, memory: 1024 };
          }
          writes += 1;
          return null;
        },
      },
    });
  }
  const first = makeClient();
  const second = makeClient();
  const config = first.nodes.get("pve01").qemu.get(105).config;
  const plan = await config.plan({ cores: 4 });
  assert.equal(writes, 0);
  await assert.rejects(
    second.nodes.get("pve01").qemu.get(105).config.apply(plan),
    { code: "validation" },
  );
  digest = "b".repeat(40);
  await assert.rejects(config.apply(plan), { status: 409 });
  assert.equal(writes, 0);
  const fresh = await config.plan({ cores: 4 });
  await config.apply(fresh);
  assert.equal(writes, 1);
  await assert.rejects(config.apply(fresh), { code: "validation" });
  assert.equal(writes, 1);
  assert.ok(!JSON.stringify(fresh).includes("desired"));
  await first.close();
  await second.close();
});

test("declarative snapshots do not freeze caller inputs or accept native control injection", async () => {
  const { ConfigurationPlan } = await import("../dist/index.js");
  const remove = ["description"];
  const plan = new ConfigurationPlan(
    "resource",
    "a".repeat(40),
    1,
    {},
    {},
    [],
    remove,
  );
  remove.push("tags");
  assert.deepEqual(plan.remove, ["description"]);
  assert.throws(() => diffConfiguration({}, { delete: "scsi0" }), {
    code: "validation",
  });
  assert.throws(() => diffConfiguration({}, { memory: Infinity }), {
    code: "validation",
  });
});
