import { test } from "node:test";
import assert from "node:assert/strict";
import { integrationConfig } from "./integration/config.mjs";

// Never infer authorization merely from the presence of credentials in the shell.
test("integration is disabled by default and fails closed for incomplete explicit authorization", () => {
  assert.equal(
    integrationConfig({ PVEKIT_ENDPOINT: "https://example.invalid" }),
    undefined,
  );
  assert.throws(() =>
    integrationConfig({ PVEKIT_INTEGRATION: "authorized-read-only" }),
  );
  assert.throws(() =>
    integrationConfig({
      PVEKIT_INTEGRATION: "authorized-read-only",
      PVEKIT_ENDPOINT: "http://example.invalid",
      PVEKIT_TOKEN_ID: "id",
      PVEKIT_TOKEN_SECRET: "secret",
      PVEKIT_NODE: "pve01",
    }),
  );
});
