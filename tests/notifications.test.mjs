import test from "node:test";
import assert from "node:assert/strict";
import { inspect } from "node:util";
import { ProxmoxClient, auth } from "../dist/index.js";
test("native notifications preserve array serialization and hide sensitive response configuration", async () => {
  const calls = [];
  let value = null;
  const client = new ProxmoxClient({
    endpoint: "https://pve.invalid",
    auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
    transport: {
      /** Captures native contracts without sending notifications. */ async request(
        request,
      ) {
        calls.push(request);
        return value;
      },
    },
  });
  const notifications = client.notifications;
  assert.equal(calls.length, 0);
  await notifications.smtp.create("mail", {
    server: "smtp.invalid",
    "from-address": "root@example.invalid",
    mailto: ["one@example.invalid", "two@example.invalid"],
    password: "secret",
    disable: false,
  });
  assert.deepEqual(calls.at(-1).parameters.mailto, [
    "one@example.invalid",
    "two@example.invalid",
  ]);
  assert.equal(calls.at(-1).parameters.disable, false);
  await notifications.smtp
    .get("mail")
    .configure({ delete: ["password"], digest: "a".repeat(40) });
  assert.deepEqual(calls.at(-1).parameters.delete, ["password"]);
  value = {
    name: "webhook",
    url: "https://secret.invalid/token",
    secret: ["private"],
  };
  const config = await notifications.webhook.get("webhook").info();
  assert.ok(!JSON.stringify(config).includes("secret.invalid"));
  assert.ok(!inspect(config).includes("private"));
  assert.equal(config.configuration().name, "webhook");
  config.close();
  assert.throws(() => config.configuration(), { code: "closed" });
  assert.throws(
    () =>
      notifications.matchers.create("route", {
        expression: "{}",
        "match-severity": ["error"],
      }),
    { code: "validation" },
  );
  assert.throws(
    () =>
      notifications.gotify.create("target", {
        server: "https://gotify.invalid",
      }),
    { code: "validation" },
  );
  value = null;
  await notifications.test("mail");
  assert.equal(calls.at(-1).method, "POST");
  assert.deepEqual(calls.at(-1).path, [
    "cluster",
    "notifications",
    "targets",
    "mail",
    "test",
  ]);
  await client.close();
});
