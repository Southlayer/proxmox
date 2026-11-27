import { test } from "node:test";
import assert from "node:assert/strict";
import { parseUPID, ProxmoxResponseError } from "../dist/index.js";
import { taskFixture, fixtureUpid, nativeTaskStatus } from "./task-fixture.mjs";

// Follow upstream hex widths and preserve empty operation IDs.
test("strict UPID parsing retains process-start precision", () => {
  const info = parseUPID(fixtureUpid);
  assert.equal(info.pstart, 0x1ffffffff);
  assert.ok(Object.isFrozen(info));
  assert.equal(parseUPID(fixtureUpid.replace(":100:", "::")).id, "");
  for (const value of [
    null,
    42,
    "",
    fixtureUpid.slice(0, -1),
    fixtureUpid + "\n",
    fixtureUpid.replace("1FFFFFFFF", "FFFFFFFFFF"),
    fixtureUpid.replace("pve01", "../node"),
  ]) {
    assert.throws(() => parseUPID(value), { code: "validation" });
  }
});

// Restoring task identities never resubmits or polls work.
test("references and node history scopes remain lazy", async () => {
  const { client, calls, task } = taskFixture();
  const restored = client.tasks.fromReference(JSON.parse(JSON.stringify(task)));
  assert.equal(restored.upid, fixtureUpid);
  assert.deepEqual(task.toJSON(), {
    version: 1,
    node: "pve01",
    upid: fixtureUpid,
  });
  assert.equal(calls.length, 0);
  assert.throws(
    () => client.tasks.fromReference({ ...task.toJSON(), node: "pve02" }),
    { code: "validation" },
  );
  await client.tasks.list();
  assert.deepEqual(calls.at(-1).path, ["cluster", "tasks"]);
  await assert.rejects(client.tasks.list({ type: "vzdump" }), {
    code: "validation",
  });
  await assert.rejects(
    client.tasks.forNode("pve01").list({ unsupported: true }),
    { code: "validation" },
  );
  await client.nodes.get("pve01").tasks.list({
    offset: 0,
    limit: 0,
    errors: false,
    source: "all",
    vmid: 100,
    user: "sdk",
    type: "vzdump",
    statuses: ["ok", "error"],
  });
  assert.deepEqual(calls.at(-1).parameters, {
    start: 0,
    limit: 0,
    errors: false,
    source: "all",
    vmid: 100,
    userfilter: "sdk",
    typefilter: "vzdump",
    statusfilter: "ok,error",
  });
  await client.close();
});

// Stopped requires native exit evidence; a DELETE is only an accepted cancellation request.
test("status, result and remote cancellation retain actual evidence", async () => {
  const { client, task, fixture, calls } = taskFixture();
  assert.equal((await task.status()).state, "running");
  assert.equal(await task.result(), undefined);
  for (const [exit, state] of [
    ["OK", "succeeded"],
    ["WARNINGS: 2", "succeeded"],
    ["fixture failure", "failed"],
    ["unexpected status", "unknown"],
    [undefined, "unknown"],
  ]) {
    fixture.status = nativeTaskStatus(fixtureUpid, "stopped", exit);
    assert.equal((await task.result()).state, state);
  }
  await task.cancel();
  assert.equal(calls.at(-1).method, "DELETE");
  assert.deepEqual(calls.at(-1).path, ["nodes", "pve01", "tasks", fixtureUpid]);
  assert.equal((await task.status()).state, "unknown");
  fixture.status = {
    ...fixture.status,
    upid: fixtureUpid.replace("pve01", "pve02"),
  };
  await assert.rejects(task.status(), ProxmoxResponseError);
  await client.close();
});

// Native one-based line numbers map to zero-based request offsets.
test("bounded log pagination preserves cursors and placeholders", async () => {
  const { client, task, fixture, calls } = taskFixture();
  fixture.lines = ["first", "second", "third"];
  const page = await task.logs({ offset: 0, limit: 2 });
  assert.equal(page.nextOffset, 2);
  assert.equal(page.total, 3);
  assert.deepEqual(
    (await task.logs({ offset: page.nextOffset, limit: 2 })).lines,
    [{ n: 3, t: "third" }],
  );
  assert.equal(calls.at(-1).responseEnvelope, true);
  for (const options of [
    { limit: 0 },
    { limit: 1001 },
    { offset: -1 },
    { limit: null },
  ]) {
    await assert.rejects(task.logs(options), { code: "validation" });
  }
  fixture.onLogs = () => ({ data: [{ n: 1, t: "no content" }], total: 1 });
  assert.deepEqual((await task.logs()).lines, []);
  assert.equal((await task.logs()).nextOffset, 0);
  fixture.onLogs = () => ({
    data: [{ n: 1, t: "unable to open file - fixture" }],
    total: 1,
  });
  assert.equal((await task.logs()).unavailable, true);
  await client.close();
});
