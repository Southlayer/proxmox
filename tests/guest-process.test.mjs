import test from "node:test";
import assert from "node:assert/strict";
import {
  ProxmoxClient,
  auth,
  ProxmoxApiError,
  ProxmoxPermissionError,
  ProxmoxGuestProcessError,
} from "../dist/index.js";

/** Models independently verified native contracts after transport data unwrapping. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns direct exec/file data or command-specific result envelopes. */
      async request(options) {
        calls.push(options);
        const next = responses.shift();
        if (next instanceof Error) {
          throw next;
        }
        if (typeof next === "function") {
          return next(options);
        }
        return next;
      },
    },
  });
  return {
    client,
    agent: client.nodes.get("pve01").qemu.get(103).agent,
    calls,
  };
}
test("exec sends literal argv as a native array and parses direct numeric boolean status", async () => {
  const { client, agent, calls } = fixture([
    { pid: 42 },
    { exited: 0 },
    {
      exited: 1,
      exitcode: 0,
      "out-data": "YWJj",
      "err-data": "",
      "out-truncated": 1,
      "err-truncated": 0,
    },
  ]);
  try {
    const result = await agent.exec("echo", ["a;b", "x y", ""], {
      intervalMs: 1,
    });
    assert.deepEqual(calls[0].parameters.command, ["echo", "a;b", "x y", ""]);
    assert.equal(result.stdout, "YWJj"); // PVE already decoded it; it must remain literal.
    assert.equal(result.stdoutTruncated, true);
    assert.equal(result.stderrTruncated, false);
    assert.equal(result.exitCode, 0);
    assert.equal(calls[1].parameters.pid, 42);
  } finally {
    await client.close();
  }
});
test("process handles are lazy and reject invalid JavaScript identifiers and commands", async () => {
  const { client, agent, calls } = fixture();
  try {
    assert.equal(agent.fromPID(1).pid, 1);
    assert.equal(calls.length, 0);
    for (const options of [
      { timeoutMs: 0 },
      { intervalMs: 0 },
      { timeoutMs: 2147483648 },
    ]) {
      await assert.rejects(agent.exec("echo", [], options), {
        code: "validation",
      });
    }
    assert.equal(calls.length, 0);
    for (const pid of [0, -1, "1", null, 1.5, NaN]) {
      assert.throws(() => agent.fromPID(pid), { code: "validation" });
    }
    for (const [command, args] of [
      [null, []],
      ["", []],
      ["echo", null],
      ["echo", [1]],
      ["echo", ["\0"]],
    ]) {
      await assert.rejects(agent.spawn(command, args), { code: "validation" });
    }
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});
test("malformed spawn preserves unknown submitted outcome without leaking output", async () => {
  for (const response of [
    null,
    { result: { pid: 1 } },
    { pid: "1" },
    { pid: 0 },
  ]) {
    const { client, agent } = fixture([response]);
    try {
      await assert.rejects(agent.spawn("echo"), {
        code: "response",
        outcomeUnknown: true,
      });
    } finally {
      await client.close();
    }
  }
});
test("process status rejects malformed flags, numbers and excessive output", async () => {
  for (const response of [
    {},
    { exited: "1" },
    { exited: 2 },
    { exited: 1, exitcode: 1.5 },
    { exited: 1, "out-data": "secret".repeat(50000) },
  ]) {
    const { client, agent } = fixture([response]);
    try {
      await assert.rejects(agent.fromPID(1).status(), { code: "response" });
    } finally {
      await client.close();
    }
  }
});
test("nonzero exits are results by default and safe typed errors on explicit request", async () => {
  const { client, agent } = fixture([
    { exited: 1, exitcode: 2 },
    { exited: 1, signal: 9, "out-data": "sensitive-output" },
  ]);
  try {
    assert.equal((await agent.fromPID(1).wait()).exitCode, 2);
    await assert.rejects(
      agent.fromPID(2).wait({ throwOnNonZero: true }),
      (error) => {
        assert.ok(error instanceof ProxmoxGuestProcessError);
        assert.equal(error.terminationSignal, 9);
        assert.ok(!JSON.stringify(error).includes("sensitive-output"));
        return true;
      },
    );
  } finally {
    await client.close();
  }
});
test("process deadlines abort pending reads and never request remote termination", async () => {
  const { client, agent, calls } = fixture([() => new Promise(() => {})]);
  try {
    await assert.rejects(agent.fromPID(1).wait({ timeoutMs: 10 }), {
      code: "timeout",
    });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "GET");
  } finally {
    await client.close();
  }
});
test("process monitoring cancellation and shutdown release pending observers", async () => {
  for (const close of [false, true]) {
    const { client, agent, calls } = fixture([() => new Promise(() => {})]);
    const controller = new AbortController();
    const waiting = agent.fromPID(1).wait({ signal: controller.signal });
    await new Promise((resolve) => setImmediate(resolve));
    if (close) {
      await client.close();
    } else {
      controller.abort("secret");
    }
    await assert.rejects(waiting, { code: close ? "closed" : "cancelled" });
    assert.equal(calls.length, 1);
    await client.close();
  }
});
test("readiness retries transient ping failures only and stops at success", async () => {
  const { client, agent, calls } = fixture([
    new ProxmoxApiError(500, true),
    { result: null },
  ]);
  try {
    await agent.waitUntilReady({ intervalMs: 1 });
    assert.equal(calls.length, 2);
    assert.ok(calls.every((call) => call.path.at(-1) === "ping"));
  } finally {
    await client.close();
  }
});
test("readiness fails promptly on permission denial, malformed results and pre-cancellation", async () => {
  for (const response of [new ProxmoxPermissionError(), { result: "bad" }]) {
    const { client, agent, calls } = fixture([response]);
    try {
      await assert.rejects(agent.waitUntilReady({ intervalMs: 1 }));
      assert.equal(calls.length, 1);
      await assert.rejects(
        agent.waitUntilReady({ signal: AbortSignal.abort() }),
        { code: "cancelled" },
      );
      assert.equal(calls.length, 1);
    } finally {
      await client.close();
    }
  }
});
test("guest binary reads use direct Base64 contract with native truncation metadata", async () => {
  const { client, agent, calls } = fixture([
    { content: "AP+A", "bytes-read": 3, truncated: 1 },
    { content: "aGkK", "bytes-read": 3 },
  ]);
  try {
    assert.equal(calls.length, 0);
    const binary = await agent.files.readBinary("C:\\test.bin", {
      maxBytes: 3,
    });
    assert.deepEqual([...binary.content], [0, 255, 128]);
    assert.equal(binary.truncated, true);
    assert.equal(calls[0].parameters.decode, false);
    assert.equal((await agent.files.read("/etc/hostname")).content, "hi\n");
  } finally {
    await client.close();
  }
});
test("guest reads reject invalid Base64, byte counts, UTF-8 and size boundaries", async () => {
  for (const response of [
    { result: { content: "" } },
    { content: "%%%" },
    { content: "YQ==", "bytes-read": 2 },
    { content: "YWI=" },
  ]) {
    const { client, agent } = fixture([response]);
    try {
      await assert.rejects(agent.files.readBinary("/test", { maxBytes: 1 }), {
        code: "response",
      });
    } finally {
      await client.close();
    }
  }
  const { client, agent, calls } = fixture([{ content: "/w==" }]);
  try {
    await assert.rejects(agent.files.read("/test"), { code: "response" });
    for (const maxBytes of [0, -1, 524289, "1", null]) {
      await assert.rejects(agent.files.readBinary("/test", { maxBytes }), {
        code: "validation",
      });
    }
    assert.equal(calls.length, 1);
  } finally {
    await client.close();
  }
});
test("guest writes encode binary once, truncate explicitly and expect direct null", async () => {
  const { client, agent, calls } = fixture([null, { result: null }]);
  try {
    await agent.files.writeBinary("/test", Uint8Array.of(0, 255));
    assert.deepEqual(calls[0].parameters, {
      file: "/test",
      content: "AP8=",
      encode: false,
    });
    await assert.rejects(agent.files.write("/test", "secret"), {
      code: "response",
      outcomeUnknown: true,
    });
    for (const data of [null, "text", new Uint8Array(46081)]) {
      await assert.rejects(agent.files.writeBinary("/test", data), {
        code: "validation",
      });
    }
    await assert.rejects(agent.files.write("/test", "x".repeat(61441)), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});
test("guest administration uses verified verbs and keeps passwords in request bodies", async () => {
  const { client, agent, calls } = fixture([
    { result: null },
    { result: 2 },
    { result: "frozen" },
    { result: 2 },
    { result: {} },
  ]);
  try {
    await agent.setPassword({
      username: "root",
      password: "fixture-password",
      crypted: false,
    });
    assert.equal(calls[0].parameters.password, "fixture-password");
    assert.equal(calls[0].method, "POST");
    assert.equal(await agent.fsFreeze(), 2);
    assert.equal(await agent.fsFreezeStatus(), "frozen");
    assert.equal(await agent.fsThaw(), 2);
    await agent.fsTrim();
    await assert.rejects(
      agent.setPassword({ username: "root", password: "bad" }),
      { code: "validation" },
    );
    await client.close();
    await assert.rejects(agent.files.read("/test"), { code: "closed" });
  } finally {
    await client.close();
  }
});

test("additional guest information preserves native units, zero and missing fields", async () => {
  const { client, agent } = fixture([
    { result: [{ user: "root", "login-time": 0 }] },
    { result: { offset: 0 } },
    { result: 1700000000000000000 },
    { result: [{ name: "sda", partition: false, dependencies: [] }] },
    { result: [{ "phys-index": 0, online: true }] },
    { result: { size: 4096 } },
    { result: [{ "logical-id": 0, online: 1, "can-offline": 0 }] },
  ]);
  try {
    assert.equal((await agent.users())[0].loginTime, 0);
    assert.equal((await agent.timezone()).zone, undefined);
    assert.equal(await agent.time(), 1700000000000000000);
    assert.equal((await agent.disks())[0].partition, false);
    assert.equal((await agent.memoryBlocks())[0].index, 0);
    assert.equal((await agent.memoryBlockInfo()).size, 4096);
    assert.equal((await agent.vcpus())[0].canOffline, false);
  } finally {
    await client.close();
  }
});

test("malformed password responses preserve unknown outcomes and invalid Unicode never dispatches", async () => {
  const { client, agent, calls } = fixture([null, {}]);
  try {
    for (let attempt = 0; attempt < 2; attempt++) {
      await assert.rejects(
        agent.setPassword({ username: "root", password: "fixture-password" }),
        { code: "response", outcomeUnknown: true },
      );
    }
    await assert.rejects(
      agent.setPassword({ username: "root", password: "fixture\ud800" }),
      { code: "validation" },
    );
    assert.equal(calls.length, 2);
  } finally {
    await client.close();
  }
});
test("guest interface validation rejects malformed and mismatched IP families", async () => {
  for (const [family, ip] of [
    ["ipv4", "999.1.1.1"],
    ["ipv4", "::1"],
    ["ipv6", "192.0.2.1"],
    ["future", "::1"],
  ]) {
    const { client, agent } = fixture([
      {
        result: [
          {
            name: "eth0",
            "ip-addresses": [
              { "ip-address-type": family, "ip-address": ip, prefix: 24 },
            ],
          },
        ],
      },
    ]);
    try {
      await assert.rejects(agent.networkInterfaces(), { code: "response" });
    } finally {
      await client.close();
    }
  }
});
