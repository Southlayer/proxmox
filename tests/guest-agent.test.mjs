import test from "node:test";
import assert from "node:assert/strict";
import {
  ProxmoxClient,
  auth,
  ProxmoxPermissionError,
  GuestAgent,
} from "../dist/index.js";

/** Creates an isolated native-envelope fixture; never accesses a live VM. */
function fixture() {
  const calls = [];
  const state = { result: {}, error: undefined };
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Models the PVE data.result envelope after transport unwrapping. */
      async request(options) {
        calls.push(options);
        if (state.error) {
          throw state.error;
        }
        return { result: state.result };
      },
    },
  });
  return {
    client,
    calls,
    state,
    agent: client.nodes.get("pve01").qemu.get(103).agent,
  };
}
test("Guest Agent handles are lazy and ping uses the verified POST/result contract", async () => {
  const { client, agent, calls } = fixture();
  assert.ok(agent instanceof GuestAgent);
  assert.equal(calls.length, 0);
  await agent.ping();
  assert.equal(calls[0].method, "POST");
  assert.deepEqual(calls[0].path, [
    "nodes",
    "pve01",
    "qemu",
    "103",
    "agent",
    "ping",
  ]);
  await client.close();
});
test("Guest Agent capabilities and OS fields preserve unknown and absent native values", async () => {
  const { client, agent, state, calls } = fixture();
  state.result = {
    version: "10.1.0",
    supported_commands: [
      { name: "guest-ping", enabled: true, "success-response": true },
    ],
  };
  assert.equal((await agent.capabilities()).commands[0].enabled, true);
  assert.equal(calls.at(-1).method, "GET");
  state.result = { id: "debian", "kernel-release": "fixture", extra: 0 };
  const os = await agent.osInfo();
  assert.equal(os.id, "debian");
  assert.equal(os.version, undefined);
  assert.equal(os.raw.extra, 0);
  state.result = {
    "pretty-name": "Debian",
    "version-id": "13",
    "kernel-version": "fixture",
    machine: "x86_64",
    variant: "Server",
    "variant-id": "server",
  };
  const expanded = await agent.osInfo();
  assert.equal(expanded.prettyName, "Debian");
  assert.equal(expanded.versionId, "13");
  assert.equal(expanded.machine, "x86_64");
  assert.equal(expanded.variantId, "server");
  state.result = { "host-name": "guest01" };
  assert.equal((await agent.hostname()).hostname, "guest01");
  await client.close();
});
test("Guest network and filesystem responses retain native address families and zero utilization", async () => {
  const { client, agent, state } = fixture();
  state.result = [
    {
      name: "eth0",
      "hardware-address": "02:00:00:00:00:01",
      "ip-addresses": [
        { "ip-address-type": "ipv4", "ip-address": "192.0.2.1", prefix: 24 },
        { "ip-address-type": "ipv6", "ip-address": "2001:db8::1", prefix: 64 },
      ],
    },
  ];
  assert.equal(
    (await agent.networkInterfaces())[0].addresses[1].family,
    "ipv6",
  );
  state.result = [
    {
      name: "vda1",
      mountpoint: "/",
      type: "ext4",
      "used-bytes": 0,
      "total-bytes": 1024,
    },
  ];
  assert.equal((await agent.filesystems())[0].usedBytes, 0);
  state.result = [
    {
      name: "eth0",
      "ip-addresses": [
        { "ip-address-type": "ipv4", "ip-address": "192.0.2.1", prefix: 64 },
      ],
    },
  ];
  await assert.rejects(agent.networkInterfaces(), { code: "response" });
  await client.close();
});
test("Guest Agent rejects malformed results and respects permissions, cancellation and close", async () => {
  const { client, agent, state, calls } = fixture();
  state.result = "sensitive-invalid-result";
  await assert.rejects(
    agent.ping(),
    (error) =>
      error.code === "response" && !error.message.includes("sensitive"),
  );
  state.error = new ProxmoxPermissionError(403);
  await assert.rejects(agent.osInfo(), { code: "permission" });
  const count = calls.length;
  await assert.rejects(agent.ping({ signal: AbortSignal.abort() }), {
    code: "cancelled",
  });
  assert.equal(calls.length, count);
  await client.close();
  await assert.rejects(agent.hostname(), { code: "closed" });
});
test("native guest statistics retain cumulative units, optional fields and unknown properties", async () => {
  const { client, agent, state, calls } = fixture();
  try {
    state.result = [
      {
        type: "linux",
        cpu: 0,
        user: 120,
        nice: 0,
        system: 30,
        idle: 1000,
        future: 2,
      },
    ];
    const [cpu] = await agent.cpuStatistics();
    assert.equal(cpu.cpu, 0);
    assert.equal(cpu.userMs, 120);
    assert.equal(cpu.ioWaitMs, undefined);
    assert.equal(cpu.raw.future, 2);
    state.result = [
      {
        name: "sda",
        major: 8,
        minor: 0,
        stats: {
          "read-sectors": 0,
          "write-ticks": 12,
          "ios-pgr": 2,
          future: 3,
        },
      },
    ];
    const [disk] = await agent.diskStatistics();
    assert.equal(disk.counters["read-sectors"], 0);
    assert.equal(disk.counters["read-ticks"], undefined);
    assert.equal(disk.raw.stats.future, 3);
    state.result = { load1m: 0, load5m: 1.25, load15m: 0.5 };
    assert.equal((await agent.load()).fiveMinutes, 1.25);
    assert.deepEqual(
      calls.map((call) => call.path.at(-1)),
      ["get-cpustats", "get-diskstats", "get-load"],
    );
    assert.ok(calls.every((call) => call.method === "GET"));
  } finally {
    await client.close();
  }
});
test("guest statistics reject malformed native contracts without substituting zero", async () => {
  const { client, agent, state } = fixture();
  try {
    state.result = [{ type: "linux", cpu: 0, user: "secret" }];
    await assert.rejects(agent.cpuStatistics(), { code: "response" });
    state.result = [
      { name: "sda", major: 8, minor: 0, stats: { "read-sectors": -1 } },
    ];
    await assert.rejects(agent.diskStatistics(), { code: "response" });
    state.result = { load1m: 0, load5m: 1 };
    await assert.rejects(agent.load(), { code: "response" });
    state.result = [{ type: "future", native: 1 }];
    assert.equal((await agent.cpuStatistics())[0].userMs, undefined);
  } finally {
    await client.close();
  }
});
