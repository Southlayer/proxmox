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

test("native compound normalization preserves meaningful order and exposes explicit planning limitations", async () => {
  const { diffConfiguration, projectPendingConfiguration } =
    await import("../dist/resources/declarative/index.js");
  assert.equal(
    diffConfiguration(
      { scsi0: "local:vm-100-disk-0,size=8G,cache=none" },
      { scsi0: "cache=none,file=local:vm-100-disk-0,size=8192M" },
    )[0].kind,
    "unchanged",
  );
  assert.equal(
    diffConfiguration(
      { cpu: "host,flags=+aes" },
      { cpu: "flags=+aes,cputype=host" },
    )[0].kind,
    "unchanged",
  );
  assert.equal(
    diffConfiguration(
      { boot: "order=scsi0;net0" },
      { boot: "order=net0;scsi0" },
    )[0].kind,
    "modified",
  );
  assert.equal(
    projectPendingConfiguration({ memory: 1024, tags: "old" }, [
      { key: "memory", value: 1024, pending: 2048 },
      { key: "tags", value: "old", delete: 1 },
    ]).memory,
    2048,
  );
  assert.equal(
    projectPendingConfiguration({ tags: "old" }, [{ key: "tags", delete: 2 }])
      .tags,
    undefined,
  );
  const change = diffConfiguration(
    { scsi0: "local:vm-100-disk-0,size=8G" },
    { scsi0: "local:vm-100-disk-0,size=16G" },
  )[0];
  assert.equal(change.category, "storage");
  assert.ok(
    change.limitations.some((value) => value.includes("explicit-resize")),
  );
});
test("detailed application distinguishes stale preflight from unknown submitted outcome and supports drift reconciliation", async () => {
  const { ProxmoxConnectionError } = await import("../dist/index.js");
  let writes = 0;
  let digest = "a".repeat(40);
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Exposes native configuration and an ambiguous submitted write. */ async request(
        request,
      ) {
        if (request.method === "GET") {
          return { digest, cores: 2 };
        }
        writes += 1;
        throw new ProxmoxConnectionError(true);
      },
    },
  });
  const config = client.nodes.get("pve01").qemu.get(100).config;
  const plan = await config.plan({ cores: 4 });
  digest = "b".repeat(40);
  const stale = await config.applyDetailed(plan);
  assert.equal(stale.status, "not-submitted");
  assert.equal(writes, 0);
  const fresh = await config.plan({ cores: 4 });
  const result = await config.applyDetailed(fresh);
  assert.equal(result.status, "unknown");
  assert.equal(result.reconciliationRequired, true);
  assert.equal(writes, 1);
  assert.equal((await config.reconcile(fresh))[0].kind, "modified");
  await client.close();
});
