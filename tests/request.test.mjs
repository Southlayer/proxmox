import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ProxmoxClient,
  HttpsTransport,
  auth,
  ProxmoxValidationError,
} from "../dist/index.js";

/** Captures validated requests at the injectable transport boundary. */
function createCaptureClient() {
  const requests = [];
  const transport = {
    /** Captures only local fixture data. */
    async request(options) {
      requests.push(options);
      return null;
    },
  };
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport,
  });
  return { client, requests };
}

// Encoded strings and decoded segment arrays arrive at the same native boundary.
test("raw API accepts conventional strings and decoded segments", async () => {
  const { client, requests } = createCaptureClient();
  try {
    await client.raw.get("/nodes/pve01/tasks/UPID%3Anode%3A/status");
    await client.raw.get(["nodes", "pve01", "tasks", "UPID:node:", "status"]);
    assert.deepEqual(requests[0].path, requests[1].path);
    await client.raw.get("access/users", {
      parameters: { tokenid: "fixture", "password-policy": "fixture" },
    });
    assert.equal(requests.length, 3);
  } finally {
    await client.close();
  }
});

// Paths are validated even when the consumer supplies its own transport.
test("adversarial paths cannot change origins or escape the API root", async () => {
  const { client, requests } = createCaptureClient();
  try {
    for (const path of [
      "https://example.invalid/version",
      "//example.invalid",
      "../version",
      "/%2e%2e/version",
      "/./version",
      "/nodes//status",
      "/nodes?ticket=fixture",
      "/nodes#fragment",
      "/nodes/%",
      "/nodes/%5c",
      "/nodes/%00",
      ["../version"],
      [null],
      [1],
      null,
      {},
      123,
    ]) {
      await assert.rejects(client.raw.get(path), ProxmoxValidationError);
    }
    assert.equal(requests.length, 0);
  } finally {
    await client.close();
  }
});

// JavaScript inputs must fail with sanitized SDK errors, never native TypeErrors.
test("runtime request and configuration validation retain safe diagnostics", async () => {
  for (const options of [
    null,
    {},
    { endpoint: 1 },
    { endpoint: "https://host/a/../" },
    { endpoint: "https://host", timeoutMs: null },
    { endpoint: "https://host", concurrency: 0 },
    { endpoint: "https://host", ca: false },
  ]) {
    assert.throws(() => new HttpsTransport(options), ProxmoxValidationError);
  }
  const transport = new HttpsTransport({ endpoint: "https://example.invalid" });
  try {
    for (const options of [
      null,
      {},
      { method: "PATCH", path: [] },
      { method: "GET", path: [], signal: {} },
      { method: "GET", path: [], responseEnvelope: "yes" },
      { method: "GET", path: [], parameters: null },
      { method: "GET", path: [], parameters: { count: NaN } },
    ]) {
      await assert.rejects(
        transport.request(options, {}),
        ProxmoxValidationError,
      );
    }
    await assert.rejects(
      transport.request(
        {
          method: "GET",
          path: [],
          parameters: { password: "sensitive-fixture" },
        },
        {},
      ),
      (error) => {
        assert.equal(error.field, "parameters");
        assert.equal(error.reason, "sensitive-query");
        assert.ok(!JSON.stringify(error).includes("sensitive-fixture"));
        return true;
      },
    );
    await assert.rejects(
      transport.request(
        { method: "POST", path: [], signal: AbortSignal.abort() },
        {},
      ),
      { code: "cancelled", outcomeUnknown: false },
    );
    await assert.rejects(
      transport.request(
        { method: "GET", path: [] },
        { Authorization: "sensitive-fixture\r\ninvalid" },
      ),
      ProxmoxValidationError,
    );
  } finally {
    transport.close();
  }
});
