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

// Mutation authorization is independent from credentials, and target IDs never include source templates.
test("disposable profiles reject unsafe scopes and stay disabled without both authorizations", async () => {
  const { disposableConfig, validateLabFixture } =
    await import("./integration/lab-config.mjs");
  assert.equal(
    disposableConfig({ PVEKIT_INTEGRATION: "authorized-disposable" }),
    undefined,
  );
  const fixture = {
    disposable: true,
    pool: "pvekit-test-ci",
    storage: "teststore",
    vmids: [910001, 910002, 910003, 910004],
    qemuTemplate: 900000,
    lxcTemplate: "teststore:vztmpl/base.tar.zst",
  };
  assert.deepEqual(validateLabFixture(fixture).vmids, fixture.vmids);
  assert.throws(() => validateLabFixture({ ...fixture, disposable: false }));
  assert.throws(() => validateLabFixture({ ...fixture, pool: "production" }));
  assert.throws(() => validateLabFixture({ ...fixture, qemuTemplate: 910001 }));
  assert.throws(() =>
    validateLabFixture({ ...fixture, vmids: [910001, 910001, 910003, 910004] }),
  );
  assert.throws(() =>
    validateLabFixture({ ...fixture, features: ["backup-restore"] }),
  );
});

// Cluster-wide and certificate scenarios require additional, explicit disposable-fixture intent.
test("cluster mutation profiles require isolation and management certificate intent", async () => {
  const { validateLabFixture } = await import("./integration/lab-config.mjs");
  const fixture = {
    disposable: true,
    pool: "pvekit-test-ci",
    storage: "teststore",
    vmids: [910001, 910002, 910003, 910004],
    qemuTemplate: 900000,
    lxcTemplate: "teststore:vztmpl/base.tar.zst",
  };
  assert.throws(() => validateLabFixture({ ...fixture, features: ["sdn"] }));
  assert.throws(() =>
    validateLabFixture({
      ...fixture,
      features: ["sdn-apply"],
      isolatedCluster: true,
    }),
  );
  assert.throws(() =>
    validateLabFixture({
      ...fixture,
      features: ["certificates"],
      isolatedCluster: true,
    }),
  );
  assert.throws(() =>
    validateLabFixture({ ...fixture, features: ["network"] }),
  );
});
