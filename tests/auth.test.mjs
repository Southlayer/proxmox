import { test } from "node:test";
import assert from "node:assert/strict";
import { inspect } from "node:util";
import {
  ProxmoxClient,
  auth,
  ProxmoxValidationError,
  ProxmoxAuthenticationError,
} from "../dist/index.js";

// Failed shared login is not automatically retried; an explicit later call can retry.
test("revoked credentials fail once and release single-flight state", async () => {
  const fixture = deferredLoginClient();
  const first = fixture.client.version();
  const second = fixture.client.version();
  await fixture.started;
  fixture.login.reject(new ProxmoxAuthenticationError(401));
  await Promise.all([
    assert.rejects(first, { code: "authentication", status: 401 }),
    assert.rejects(second, { code: "authentication", status: 401 }),
  ]);
  assert.equal(fixture.calls.length, 1);
  await assert.rejects(fixture.client.version(), ProxmoxAuthenticationError);
  assert.equal(fixture.calls.length, 2);
  await fixture.client.close();
});

// Password sessions renew on demand rather than keeping recurring timers alive.
test("password ticket expiry triggers one concurrent refresh", async () => {
  const originalNow = Date.now;
  let now = originalNow();
  // Controlled wall clock exercises expiry without waiting for real time to pass.
  Date.now = () => now;
  const fixture = deferredLoginClient();
  try {
    fixture.login.resolve(sessionResponse());
    await fixture.client.version();
    now += 2 * 60 * 60 * 1000;
    await Promise.all([fixture.client.version(), fixture.client.version()]);
    assert.equal(
      fixture.calls.filter((call) => call.options.path[0] === "access").length,
      2,
    );
  } finally {
    Date.now = originalNow;
    await fixture.client.close();
  }
});

// Caller-owned transports can ignore signals; the SDK still releases local waiting.
test("shutdown releases active injected write waiters without closing shared transport", async () => {
  const started = Promise.withResolvers();
  const operation = Promise.withResolvers();
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Holds a native write after dispatch until the fixture releases it. */
      request() {
        started.resolve();
        return operation.promise;
      },
    },
  });
  const pending = client.raw.post("/fixture");
  await started.promise;
  await client.close();
  await assert.rejects(pending, { code: "closed", outcomeUnknown: true });
  operation.resolve(null);
});

/** Produces a sanitized usable ticket response for the fake transport boundary. */
function sessionResponse() {
  return { ticket: "PVE:fixture", CSRFPreventionToken: "csrf" };
}

/** Exposes explicit login completion, so cancellation tests need no timing sleeps. */
function deferredLoginClient(
  authentication = auth.password({
    username: "sdk@customrealm",
    password: "sensitive-fixture",
  }),
) {
  const login = Promise.withResolvers();
  const started = Promise.withResolvers();
  const calls = [];
  let closeCount = 0;
  const transport = {
    /** Records requests and holds only the ticket endpoint until the test releases it. */
    async request(options, headers) {
      calls.push({ options, headers });
      if (options.path.join("/") === "access/ticket") {
        started.resolve();
        return login.promise;
      }
      return { version: "fixture", release: "fixture", repoid: "fixture" };
    },
    /** Must never be called for this injected, caller-owned transport. */
    close() {
      closeCount++;
    },
  };
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: authentication,
    transport,
  });
  return {
    client,
    login,
    started: started.promise,
    calls,
    getCloseCount: () => closeCount,
  };
}

// A cancelled waiter cannot clear the pending login still needed by others.
test("shared login survives cancellation of one waiter and remains single-flight", async () => {
  const fixture = deferredLoginClient();
  const controller = new AbortController();
  const cancelled = fixture.client.version({ signal: controller.signal });
  const survivor = fixture.client.version();
  await fixture.started;
  controller.abort("sensitive-fixture");
  await assert.rejects(cancelled, { code: "cancelled", outcomeUnknown: false });
  const thirdCaller = fixture.client.version();
  fixture.login.resolve(sessionResponse());
  await Promise.all([survivor, thirdCaller]);
  assert.equal(
    fixture.calls.filter((call) => call.options.path[0] === "access").length,
    1,
  );
  assert.equal(fixture.calls.length, 3);
  await fixture.client.close();
});

// Shutdown must unblock waiters even when an injected transport ignores cancellation.
test("shutdown during login never dispatches pending native writes", async () => {
  const fixture = deferredLoginClient();
  const pending = fixture.client.raw.post("/fixture");
  await fixture.started;
  await fixture.client.close();
  await assert.rejects(pending, { code: "closed", outcomeUnknown: false });
  fixture.login.resolve(sessionResponse());
  await Promise.resolve();
  assert.equal(fixture.calls.length, 1);
  assert.equal(fixture.calls[0].options.signal.aborted, true);
  assert.equal(fixture.getCloseCount(), 0);
  await assert.rejects(fixture.client.version(), { code: "closed" });
});

// Token authentication also yields before native dispatch, so close needs a second check.
test("immediate close and pre-abort prevent token request dispatch", async () => {
  const fixture = deferredLoginClient(
    auth.token({ id: "sdk@pve!fixture", secret: "sensitive-fixture" }),
  );
  await assert.rejects(
    fixture.client.version({ signal: AbortSignal.abort() }),
    { code: "cancelled", outcomeUnknown: false },
  );
  const pending = fixture.client.version();
  await fixture.client.close();
  await assert.rejects(pending, { code: "closed" });
  assert.equal(fixture.calls.length, 0);
});

// Challenge and malformed responses are rejected without retaining signed challenge data.
for (const result of [
  { ...sessionResponse(), NeedTFA: 1 },
  { ...sessionResponse(), ticket: "PVE:!tfa!sensitive-fixture" },
  { ...sessionResponse(), ticket: "PVE:fixture;injected=value" },
  { ticket: "PVE:fixture" },
  null,
  {},
]) {
  test("invalid or MFA login response is never installed as a session", async () => {
    const fixture = deferredLoginClient();
    const pending = fixture.client.version();
    await fixture.started;
    fixture.login.resolve(result);
    await assert.rejects(pending, (error) => {
      assert.ok(error instanceof ProxmoxAuthenticationError);
      assert.ok(!JSON.stringify(error).includes("sensitive-fixture"));
      return true;
    });
    assert.equal(fixture.calls.length, 1);
    await fixture.client.close();
  });
}

// Renewal is explicit for supplied tickets and single-flight like password login.
test("expired supplied tickets renew only when configured", async () => {
  const fixture = deferredLoginClient(
    auth.ticket({
      ticket: "PVE:old",
      csrfToken: "old-csrf",
      expiresAt: 0,
      renewAs: "sdk@pve",
    }),
  );
  const pending = fixture.client.raw.put("/fixture");
  await fixture.started;
  fixture.login.resolve(sessionResponse());
  await pending;
  assert.deepEqual(fixture.calls[0].options.parameters, {
    username: "sdk@pve",
    password: "PVE:old",
  });
  assert.equal(fixture.calls[1].headers.CSRFPreventionToken, "csrf");
  await fixture.client.close();
  const noRenewal = deferredLoginClient(
    auth.ticket({ ticket: "PVE:old", expiresAt: 0 }),
  );
  await assert.rejects(noRenewal.client.version(), ProxmoxAuthenticationError);
  assert.equal(noRenewal.calls.length, 0);
  await noRenewal.client.close();
});

// Inspecting client/session internals must not reveal password or ticket fields.
test("credential snapshots and private session state avoid accidental inspection leaks", async () => {
  const configuration = auth.password({
    username: "sdk@pve",
    password: "sensitive-fixture",
  });
  const fixture = deferredLoginClient(configuration);
  configuration.credentials.password = "mutated";
  const pending = fixture.client.version();
  await fixture.started;
  assert.equal(
    fixture.calls[0].options.parameters.password,
    "sensitive-fixture",
  );
  // The fixture transport captures payloads; inspect the session itself, not that test recorder.
  assert.ok(
    !inspect(fixture.client.session, { showHidden: true, depth: 5 }).includes(
      "sensitive-fixture",
    ),
  );
  fixture.login.resolve(sessionResponse());
  await pending;
  await fixture.client.close();
});

// JavaScript callers need the same safe validation as TypeScript callers.
test("credential helpers and hand-authored configurations validate runtime inputs", () => {
  for (const configuration of [
    null,
    {},
    { kind: "unknown", credentials: {} },
    {
      kind: "token",
      credentials: { id: "sdk@pve", secret: "sensitive-fixture" },
    },
    {
      kind: "token",
      credentials: { id: "sdk@pve!fixture", secret: "sensitive-fixture\r\n" },
    },
    {
      kind: "password",
      credentials: { username: "sdk", password: "sensitive-fixture" },
    },
    { kind: "password", credentials: { username: "sdk@pve", password: 42 } },
    { kind: "ticket", credentials: { ticket: "PVE:fixture;other=cookie" } },
    { kind: "ticket", credentials: { ticket: "PVE:fixture", expiresAt: NaN } },
  ]) {
    assert.throws(
      () =>
        new ProxmoxClient({
          endpoint: "https://example.invalid",
          auth: configuration,
        }),
      (error) => {
        assert.ok(error instanceof ProxmoxValidationError);
        assert.equal(error.field, "auth");
        assert.ok(!JSON.stringify(error).includes("sensitive-fixture"));
        return true;
      },
    );
  }
  for (const input of [null, {}, { username: null, password: false }]) {
    assert.throws(() => auth.password(input), ProxmoxValidationError);
  }
});
