import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ProxmoxClient,
  auth,
  HttpsTransport,
  ProxmoxError,
} from "../dist/index.js";

/** Captures native requests without reaching a cluster. */
function fixture(authentication) {
  const calls = [];
  const transport = {
    /** Returns sanitized upstream envelopes after transport unwrapping. */
    async request(options, headers) {
      calls.push({ options, headers });
      if (options.path.join("/") === "access/ticket") {
        return { ticket: "PVE:fixture", CSRFPreventionToken: "csrf" };
      }
      return { version: "fixture", release: "fixture", repoid: "fixture" };
    },
  };
  return {
    calls,
    client: new ProxmoxClient({
      endpoint: "https://example.invalid",
      auth: authentication,
      transport,
    }),
  };
}
// Verify tokens do not create a session or attach CSRF headers.
test("token requests and close", async () => {
  const { client, calls } = fixture(
    auth.token({ id: "sdk@pve!test", secret: "fixture" }),
  );
  assert.deepEqual(await client.version(), {
    version: "fixture",
    release: "fixture",
    repoid: "fixture",
  });
  assert.deepEqual(calls[0].headers, {
    Authorization: "PVEAPIToken=sdk@pve!test=fixture",
  });
  await client.close();
  await assert.rejects(client.version(), { code: "closed" });
});
// Concurrent callers share one lazy login across all password-compatible realms.
for (const realm of ["pam", "pve", "custom"]) {
  test(`single-flight ${realm} login and CSRF`, async () => {
    const { client, calls } = fixture(
      auth.password({ username: `sdk@${realm}`, password: "fixture" }),
    );
    await Promise.all([client.version(), client.version()]);
    await client.raw.put(["fixture"], {
      parameters: { enabled: false, count: 0 },
    });
    assert.equal(
      calls.filter((call) => call.options.path[0] === "access").length,
      1,
    );
    assert.equal(calls.at(-1).headers.CSRFPreventionToken, "csrf");
    assert.equal(calls.at(-1).headers.Cookie, "PVEAuthCookie=PVE:fixture");
    await client.close();
  });
}
// Existing sessions must supply CSRF before any write is attempted.
test("ticket writes fail locally without CSRF", async () => {
  const { client, calls } = fixture(auth.ticket({ ticket: "PVE:fixture" }));
  await assert.rejects(client.raw.post(["fixture"]), {
    code: "authentication",
  });
  assert.equal(calls.length, 0);
  await client.close();
});
// Deployment endpoint validation must reject embedded credentials and HTTP.
test("endpoint safety and local path validation", async () => {
  for (const endpoint of [
    "http://localhost",
    "https://user:secret@localhost",
    "https://localhost/other",
  ]) {
    assert.throws(() => new HttpsTransport({ endpoint }), ProxmoxError);
  }
  const transport = new HttpsTransport({ endpoint: "https://localhost" });
  for (const path of [[".."], ["."], ["\\host"], [""]]) {
    await assert.rejects(transport.request({ method: "GET", path }, {}), {
      code: "validation",
    });
  }
  // Invalid requests fail before admission and leave the pool available.
  for (const parameters of [
    { password: "fixture" },
    { count: NaN },
    { nested: {} },
  ]) {
    await assert.rejects(
      transport.request({ method: "GET", path: ["version"], parameters }, {}),
      { code: "validation" },
    );
  }
  transport.close();
  await assert.rejects(
    transport.request({ method: "GET", path: ["version"] }, {}),
    { code: "closed" },
  );
});
