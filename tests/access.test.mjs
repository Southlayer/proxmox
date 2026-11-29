import { test } from "node:test";
import assert from "node:assert/strict";
import { inspect } from "node:util";
import { ProxmoxClient, auth } from "../dist/index.js";

// Model native synchronous access writes without contacting any deployment.
test("access administration encodes identities once and preserves native ACL/token semantics", async () => {
  const calls = [];
  let value = null;
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures explicit requests; no automatic ACLs or secret persistence. */
      async request(request) {
        calls.push(request);
        return value;
      },
    },
  });
  try {
    const access = client.access;
    assert.equal(calls.length, 0);
    await access.users.create("user@custom", {
      enable: false,
      expire: 0,
      groups: "operators",
    });
    assert.equal(calls.at(-1).parameters.enable, false);
    await access.users.configure("user@custom", {
      groups: "operators",
      append: true,
    });
    assert.equal(calls.at(-1).parameters.append, true);
    await access.acl.delete({
      path: "/vms/100",
      roles: "PVEAuditor",
      tokens: "user@custom!sdk",
      propagate: false,
    });
    assert.equal(calls.at(-1).method, "PUT");
    assert.equal(calls.at(-1).parameters.delete, true);
    assert.equal(calls.at(-1).parameters.propagate, false);
    assert.throws(
      () =>
        access.acl.configure({
          path: "/vms/../access",
          roles: "PVEAdmin",
          users: "user@custom",
        }),
      { code: "validation" },
    );
    assert.throws(
      () => access.users.configure("user@custom", { append: true }),
      { code: "validation" },
    );
    value = {
      "full-tokenid": "user@custom!sdk",
      value: "sensitive-one-time-secret",
      info: { privsep: 1 },
    };
    const tokens = access.users.tokens("user@custom");
    const created = await tokens.create("sdk");
    assert.equal(calls.at(-1).parameters.privsep, true);
    assert.equal(created.secret(), "sensitive-one-time-secret");
    assert.ok(!inspect(created).includes("sensitive"));
    assert.ok(!JSON.stringify(created).includes("sensitive"));
    created.close();
    assert.equal(created.secret(), "");
    value = {};
    await assert.rejects(tokens.create("broken"), {
      code: "response",
      outcomeUnknown: true,
    });
    await access.permissions({ userid: "user@custom!sdk", path: "/vms/100" });
    assert.equal(calls.at(-1).parameters.userid, "user@custom!sdk");
    await tokens.delete("sdk");
    assert.deepEqual(calls.at(-1).path, [
      "access",
      "users",
      "user@custom",
      "token",
      "sdk",
    ]);
  } finally {
    await client.close();
  }
});

// Native realm administration must not silently enable plaintext directory traffic or accept terms.
test("realm management preserves plugin schemas and secure directory creation defaults", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Returns native privilege maps only for the Administrator role. */ async request(
        request,
      ) {
        calls.push(request);
        return request.method === "GET"
          ? { "VM.Audit": 1, "Sys.Audit": 1 }
          : null;
      },
    },
  });
  try {
    await client.access.domains.create("directory", {
      type: "ldap",
      server1: "ldap.example.invalid",
      base_dn: "dc=example,dc=invalid",
      user_attr: "uid",
    });
    assert.equal(calls.at(-1).parameters.verify, true);
    assert.equal(calls.at(-1).parameters.mode, "ldaps");
    await client.access.domains.configure("directory", {
      type: "ldap",
      comment: "configured",
    });
    assert.equal(calls.at(-1).parameters.type, undefined);
    assert.equal(calls.at(-1).parameters.verify, undefined);
    assert.throws(
      () =>
        client.access.domains.create("broken", {
          type: "ldap",
          server1: "ldap.example.invalid",
        }),
      { code: "validation" },
    );
    assert.deepEqual(await client.access.privileges(), [
      "Sys.Audit",
      "VM.Audit",
    ]);
    assert.deepEqual(calls.at(-1).path, ["access", "roles", "Administrator"]);
    await client.access.domains.delete("directory");
    assert.equal(calls.at(-1).method, "DELETE");
  } finally {
    await client.close();
  }
});

// LDAP and AD share transport mechanics but must retain different native plugin schemas.
test("LDAP rejects the AD-only domain field before dispatch", async () => {
  const { RealmDefinitions } = await import("../dist/index.js");
  let writes = 0;
  const realms = new RealmDefinitions({
    /** Detects accidental native submission of an invalid plugin field. */
    async post() {
      writes++;
      return null;
    },
  });
  assert.throws(
    () =>
      realms.create("directory", {
        type: "ldap",
        server1: "ldap.example.invalid",
        base_dn: "dc=example",
        user_attr: "uid",
        domain: "ad-only",
      }),
    { code: "validation" },
  );
  assert.equal(writes, 0);
});

// Native role creation and updates have different schemas.
test("role append is update-only and requires a privilege list", () => {
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Must not dispatch invalid native input. */ async request() {
        throw new Error("Unexpected dispatch");
      },
    },
  });
  try {
    assert.throws(
      () =>
        client.access.roles.create("LabRole", {
          privs: "VM.Audit",
          append: true,
        }),
      { code: "validation" },
    );
    assert.throws(
      () => client.access.roles.configure("LabRole", { append: true }),
      { code: "validation" },
    );
  } finally {
    void client.close();
  }
});
