import test from "node:test";
import assert from "node:assert/strict";
import { ProvisioningExecution, VMProvisioningBuilder } from "../dist/index.js";
test("provisioning is lazy single-flight and records partial failure without rollback", async () => {
  const calls = [];
  const execution = new ProvisioningExecution([
    {
      id: "clone",
      run: async () => {
        calls.push("clone");
      },
    },
    {
      id: "configure",
      run: async () => {
        throw new Error("secret");
      },
    },
    {
      id: "start",
      run: async () => {
        calls.push("start");
      },
    },
  ]);
  assert.deepEqual(calls, []);
  const first = execution.wait();
  assert.equal(execution.wait(), first);
  await assert.rejects(first, { code: "api", outcomeUnknown: true });
  assert.deepEqual(calls, ["clone"]);
  assert.equal(execution.snapshot()[1].status, "failed");
  assert.equal(execution.snapshot()[2].status, "pending");
  await assert.rejects(execution.wait());
  assert.deepEqual(calls, ["clone"]);
  assert.ok(!JSON.stringify(execution.snapshot()).includes("secret"));
});
test("provisioning builders snapshot configuration and cancellation prevents submission", async () => {
  const config = { memory: 1024 };
  const builder = new VMProvisioningBuilder()
    .template(9000)
    .vmid(100)
    .configure(config);
  config.memory = 2048;
  assert.equal(builder.build().config.memory, 1024);
  assert.equal(builder.build().start, false);
  const controller = new AbortController();
  controller.abort();
  let writes = 0;
  await assert.rejects(
    new ProvisioningExecution([
      {
        id: "create",
        run: async () => {
          writes += 1;
        },
      },
    ]).wait({ signal: controller.signal }),
    { code: "cancelled" },
  );
  assert.equal(writes, 0);
});
