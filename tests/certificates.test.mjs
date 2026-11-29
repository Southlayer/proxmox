import { test } from "node:test";
import assert from "node:assert/strict";
import { ProxmoxClient, auth, inspectCertificateChain } from "../dist/index.js";

// Exercise explicit remote side effects solely through a local native-contract transport.
test("certificate mutations keep native acknowledgement/task and restart semantics", async () => {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Returns independently shaped native information, custom install and ACME worker results. */
      async request(request) {
        calls.push(request);
        if (request.path.at(-1) === "info") {
          return [
            {
              filename: "pveproxy-ssl.pem",
              notbefore: 100,
              notafter: 200,
              subject: "CN=fixture",
            },
          ];
        }
        if (request.path.at(-1) === "custom") {
          return request.method === "POST" ? { subject: "CN=fixture" } : null;
        }
        if (request.path.at(-1) === "config") {
          return null;
        }
        return "UPID:pve01:00000001:00000001:65000000:acmeregister::sdk@pve:";
      },
    },
  });
  try {
    const certificates = client.nodes.get("pve01").certificates;
    assert.equal(calls.length, 0);
    assert.equal((await certificates.list())[0].notAfter, 200);
    await certificates.install({
      certificates: "fixture-chain",
      key: "sensitive-fixture-key",
      restart: false,
    });
    assert.equal(calls.at(-1).parameters.restart, false);
    assert.equal(calls.at(-1).parameters.force, undefined);
    await certificates.remove();
    assert.equal(calls.at(-1).method, "DELETE");
    assert.equal(calls.at(-1).parameters.restart, undefined);
    assert.equal((await certificates.order()).node, "pve01");
    assert.equal(calls.at(-1).method, "POST");
    await certificates.renew({ force: false });
    assert.equal(calls.at(-1).method, "PUT");
    await certificates.configureACME({
      acme: "account=staging",
      domains: { acmedomain0: "example.invalid" },
    });
    assert.equal(calls.at(-1).parameters.acmedomain0, "example.invalid");
    assert.throws(
      () =>
        certificates.configureACME({
          domains: { acmedomain5: "example.invalid" },
        }),
      { code: "validation" },
    );
    await client.acmeAccounts.create("staging", {
      contact: "admin@example.invalid",
    });
    assert.equal(calls.at(-1).parameters.tos_url, undefined);
    await assert.rejects(
      client.acmeAccounts.create("staging", {
        contact: "admin@example.invalid",
        "eab-kid": "identity",
      }),
      { code: "validation" },
    );
    await client.acmeAccounts.configure("staging");
    assert.equal(calls.at(-1).method, "PUT");
    await client.acmeAccounts.delete("staging");
    assert.equal(calls.at(-1).method, "DELETE");
    assert.throws(() => inspectCertificateChain("private-or-invalid-data"), {
      code: "validation",
    });
  } finally {
    await client.close();
  }
});
