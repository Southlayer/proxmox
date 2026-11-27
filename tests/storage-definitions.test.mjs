import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

/** Captures storage contracts without activating, mounting or accessing real storage. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Supplies queued native data, after the transport data envelope. */
      async request(options) {
        calls.push(options);
        return responses.shift() ?? null;
      },
    },
  });
  return { client, calls };
}

test("cluster storage definitions are lazy and retain native fields and digests", async () => {
  const { client, calls } = fixture([
    [
      {
        storage: "local",
        type: "dir",
        path: "/srv/pve",
        digest: "abc",
        future: true,
      },
    ],
    { storage: "local", type: "dir", digest: "abc" },
  ]);
  try {
    const storage = client.storage.get("local");
    assert.equal(calls.length, 0);
    const definitions = await client.storage.list({ type: "dir" });
    assert.equal(definitions[0].raw.future, true);
    assert.equal((await storage.config()).digest, "abc");
    assert.deepEqual(
      calls.map((call) => call.path),
      [["storage"], ["storage", "local"]],
    );
    for (const id of ["../x", "x/y", "x,y", "", 1, null]) {
      assert.throws(() => client.storage.get(id), { code: "validation" });
    }
  } finally {
    await client.close();
  }
});

test("storage creation validates each backend and preserves sensitive generated configuration", async () => {
  const configs = [
    { id: "directory", type: "dir", path: "/srv/pve", shared: false },
    { id: "lvm", type: "lvm", vgname: "pve" },
    { id: "thin", type: "lvmthin", vgname: "pve", thinpool: "data" },
    { id: "zfs", type: "zfspool", pool: "tank/vm", sparse: true },
    { id: "nfs", type: "nfs", server: "192.0.2.2", export: "/export/pve" },
    {
      id: "smb",
      type: "cifs",
      server: "192.0.2.2",
      share: "pve",
      password: "sensitive",
    },
    { id: "rbd", type: "rbd", pool: "vm", krbd: false },
    { id: "cephfs", type: "cephfs", "fs-name": "cephfs" },
    {
      id: "pbs",
      type: "pbs",
      server: "pbs.example",
      datastore: "backup",
      namespace: "production",
      password: "sensitive",
    },
    {
      id: "iscsi",
      type: "iscsi",
      portal: "192.0.2.2",
      target: "iqn.2026-01.example:pve",
    },
  ];
  const { client, calls } = fixture(
    configs.map((config) => ({
      storage: config.id,
      type: config.type,
      config: { "encryption-key": "generated-sensitive" },
    })),
  );
  try {
    for (const config of configs) {
      const created = await client.storage.create({
        ...config,
        content: ["images"],
        nodes: ["pve01"],
      });
      assert.equal(created.id, config.id);
      assert.equal(created.raw.config["encryption-key"], "generated-sensitive");
    }
    assert.equal(calls[0].parameters.shared, false);
    assert.equal(calls[0].parameters.content, "images");
    assert.equal(calls[0].parameters.nodes, "pve01");
    assert.equal(calls[0].parameters.id, undefined);
    assert.equal(calls[0].parameters.storage, "directory");
    assert.equal(calls.filter((call) => call.method !== "POST").length, 0);
  } finally {
    await client.close();
  }
});

test("storage updates use native digests and deletion unregisters without deleting content", async () => {
  const { client, calls } = fixture([
    { storage: "backup", type: "pbs" },
    null,
    null,
  ]);
  try {
    const storage = client.storage.get("backup");
    await storage.update(
      { type: "pbs", disable: true, password: "secret" },
      { digest: "abc", delete: ["namespace"] },
    );
    await storage.update({ type: "pbs", disable: false });
    await storage.delete({ digest: "def" });
    assert.deepEqual(calls[0].parameters, {
      disable: true,
      password: "secret",
      digest: "abc",
      delete: "namespace",
    });
    assert.equal(calls[1].parameters.disable, false);
    assert.deepEqual(calls[2].parameters, { digest: "def" });
    assert.equal(calls[2].method, "DELETE");
    assert.deepEqual(calls[2].path, ["storage", "backup"]);
  } finally {
    await client.close();
  }
});

test("invalid storage inputs fail before submission with sanitized diagnostics", async () => {
  const { client, calls } = fixture();
  try {
    for (const config of [
      null,
      {},
      { id: "test", type: "lvmthin", vgname: "pve" },
      { id: "test", type: "dir", path: "relative" },
      { id: "test", type: "dir", path: "/safe", password: "secret" },
      { id: "test", type: "pbs", server: "pbs", datastore: "backup", port: 0 },
      { id: "test", type: "dir", path: "/safe", nodes: ["pve01,other"] },
      { id: "test", type: "dir", path: "/safe", content: ["bogus"] },
    ]) {
      await assert.rejects(
        client.storage.create(config),
        (error) =>
          error.code === "validation" && !error.message.includes("secret"),
      );
    }
    await assert.rejects(
      client.storage.get("local").update({ type: "dir", path: "/new" }),
      { code: "validation" },
    );
    await assert.rejects(
      client.storage.get("local").delete({ delete: ["path"] }),
      { code: "validation" },
    );
    assert.equal(calls.length, 0);
  } finally {
    await client.close();
  }
});

test("malformed storage mutation responses preserve unknown remote outcomes", async () => {
  const { client } = fixture([{ unexpected: "secret" }, true]);
  try {
    await assert.rejects(
      client.storage.create({ id: "local", type: "dir", path: "/srv/pve" }),
      { code: "response", outcomeUnknown: true },
    );
    await assert.rejects(client.storage.get("local").delete(), {
      code: "response",
      outcomeUnknown: true,
    });
  } finally {
    await client.close();
  }
});
