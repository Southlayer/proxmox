import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth } from "../dist/index.js";

/** Native UUID-shaped test concurrency token; not an authentication credential. */
const TOKEN = "00000000-0000-7000-8000-000000000001";
/** Captures native lock/configuration requests without acquiring any real lock. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Returns independently queued native responses. */
      async request(options) {
        calls.push(options);
        return responses.length ? responses.shift() : null;
      },
    },
  });
  return { client, sdn: client.sdn, calls };
}
test("native SDN lock acquisition, redacted handles and explicit release use verified contracts", async () => {
  const { client, sdn, calls } = fixture([TOKEN]);
  try {
    const lock = await sdn.acquireLock({ allowPending: true });
    assert.equal(lock.token, TOKEN);
    assert.ok(!JSON.stringify(lock).includes(TOKEN));
    assert.deepEqual(calls[0].parameters, { "allow-pending": true });
    await lock.release();
    assert.deepEqual(calls[1].path, ["cluster", "sdn", "lock"]);
    assert.equal(calls[1].method, "DELETE");
    assert.equal(calls[1].parameters["lock-token"], TOKEN);
    await sdn.forceReleaseLock();
    assert.deepEqual(calls[2].parameters, { force: true });
  } finally {
    await client.close();
  }
});
test("lock-aware SDN create/update/delete preserve digests and native names", async () => {
  const { client, sdn, calls } = fixture();
  try {
    const lock = sdn.fromLockToken(TOKEN);
    assert.equal(calls.length, 0);
    await sdn.zones.create(
      { id: "private", type: "simple" },
      { lockToken: lock.token },
    );
    await sdn.zones
      .get("private")
      .update(
        { type: "simple", mtu: 1450 },
        { lockToken: lock.token, digest: "a".repeat(40) },
      );
    await sdn.zones.get("private").delete({ lockToken: lock.token });
    for (const call of calls) {
      assert.equal(call.parameters["lock-token"], TOKEN);
      assert.equal(call.parameters.lockToken, undefined);
      assert.equal(call.lockToken, undefined);
    }
    assert.equal(calls[1].parameters.digest, "a".repeat(40));
    await assert.rejects(
      client.firewall.options.update({ enable: true }, { lockToken: TOKEN }),
      { code: "validation" },
    );
  } finally {
    await client.close();
  }
});
test("apply/reversion lock release is explicit and malformed acquisitions stay ambiguous", async () => {
  const upid =
    "UPID:pve01:00000001:00000002:00000003:reloadnetworkall::root@pam:";
  const { client, sdn, calls } = fixture([upid, null, "invalid-token"]);
  try {
    await sdn.apply({ lockToken: TOKEN, releaseLock: false });
    assert.deepEqual(calls[0].parameters, {
      "lock-token": TOKEN,
      "release-lock": false,
    });
    await sdn.revertPending({ lockToken: TOKEN, releaseLock: true });
    assert.equal(calls[1].parameters["release-lock"], true);
    await assert.rejects(sdn.acquireLock(), {
      code: "response",
      outcomeUnknown: true,
    });
    await assert.rejects(
      sdn.zones.create(
        { id: "private", type: "simple" },
        { lockToken: "sensitive-invalid" },
      ),
      (error) => {
        assert.equal(error.code, "validation");
        assert.ok(!JSON.stringify(error).includes("sensitive-invalid"));
        return true;
      },
    );
    await assert.rejects(sdn.acquireLock({ signal: AbortSignal.abort() }), {
      code: "cancelled",
    });
    await client.close();
    await assert.rejects(sdn.fromLockToken(TOKEN).release(), {
      code: "closed",
    });
  } finally {
    await client.close();
  }
});
