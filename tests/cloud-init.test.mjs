import test from "node:test";
import assert from "node:assert/strict";
import { ProxmoxTask } from "../dist/index.js";
import { cloudFixture, cloudUpid } from "./cloud-init-fixture.mjs";

test("existing snippet ownership blocks ineffective native changes and explicit replacement retains unrelated refs", async () => {
  const { client, cloud, state, calls } = cloudFixture();
  for (const config of [
    { username: "debian" },
    { password: "fixture-password" },
    { sshKeys: [] },
    { networks: { 0: { ipv4: { mode: "dhcp" } } } },
    { dns: ["1.1.1.1"] },
  ]) {
    state.response = {
      digest: "a".repeat(40),
      cicustom:
        "user=local:snippets/user.yaml,network=local:snippets/network.yaml,vendor=local:snippets/vendor.yaml",
    };
    const before = calls.length;
    await assert.rejects(cloud.configure(config), { code: "validation" });
    assert.equal(calls.length, before + 1);
  }
  state.responses = [
    {
      digest: "b".repeat(40),
      cicustom:
        "user=local:snippets/user.yaml,vendor=local:snippets/vendor.yaml",
    },
    null,
  ];
  await cloud.configure({ username: "debian" }, { replaceCustom: ["user"] });
  assert.equal(
    calls.at(-1).parameters.cicustom,
    "vendor=local:snippets/vendor.yaml",
  );
  assert.equal(calls.at(-1).parameters.digest, "b".repeat(40));
  state.responses = [
    { digest: "c".repeat(40), cicustom: "network=local:snippets/network.yaml" },
    null,
  ];
  await cloud.configure({ dns: ["1.1.1.1"] }, { replaceCustom: ["network"] });
  assert.equal(calls.at(-1).parameters.delete, "cicustom");
  assert.equal(calls.at(-1).method, "POST");
  await client.close();
});

test("Cloud-Init detach checks native drive identity and protects the removal with a digest", async () => {
  const { client, cloud, state, calls } = cloudFixture();
  state.response = {
    digest: "a".repeat(40),
    scsi0: "local:vm-100-disk-0,size=20G",
  };
  await assert.rejects(cloud.detachDrive("scsi0"), { code: "validation" });
  assert.equal(calls.length, 1);
  state.responses = [
    { digest: "b".repeat(40), ide2: "local:vm-100-cloudinit,media=cdrom" },
    null,
  ];
  assert.equal(await cloud.detachDrive("ide2"), null);
  assert.deepEqual(calls.at(-1).parameters, {
    delete: "ide2",
    digest: "b".repeat(40),
  });
  await client.close();
});

test("native Cloud-Init serializes decoded keys, DNS and multiple static/automatic IP families", async () => {
  const { client, calls, cloud, state } = cloudFixture();
  assert.equal(calls.length, 0);
  const key = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFixture fixture";
  await cloud.configure({
    username: "debian",
    password: "fixture-only",
    sshKeys: [key],
    dns: ["1.1.1.1", "2001:db8::53"],
    searchDomains: ["example.test"],
    type: "nocloud",
    upgrade: false,
    networks: {
      0: {
        ipv4: { address: "192.0.2.100/24", gateway: "192.0.2.1" },
        ipv6: { mode: "auto" },
      },
      1: {
        ipv4: { mode: "dhcp" },
        ipv6: { address: "2001:db8::100/64", gateway: "2001:db8::1" },
      },
    },
  });
  const request = calls.at(-1);
  assert.equal(request.method, "POST");
  assert.equal(request.parameters.sshkeys, encodeURIComponent(key));
  assert.equal(request.parameters.ciupgrade, false);
  assert.equal(
    request.parameters.ipconfig0,
    "ip=192.0.2.100/24,gw=192.0.2.1,ip6=auto",
  );
  assert.equal(
    request.parameters.ipconfig1,
    "ip=dhcp,ip6=2001:db8::100/64,gw6=2001:db8::1",
  );
  state.response = cloudUpid;
  assert.ok(
    (await cloud.configure({ username: "debian" })) instanceof ProxmoxTask,
  );
  await client.close();
});
test("Cloud-Init reads pending and generated text; regeneration remains synchronous null", async () => {
  const { client, calls, cloud, state } = cloudFixture();
  state.response = { ciuser: "debian", memory: 1024, digest: "a".repeat(40) };
  assert.deepEqual((await cloud.getConfig()).raw, { ciuser: "debian" });
  state.response = [{ key: "ciupgrade", value: 1, pending: 0 }];
  assert.equal((await cloud.pending())[0].pending, 0);
  state.response = "#cloud-config\nfixture: true\n";
  assert.equal(await cloud.dump("user"), state.response);
  assert.deepEqual(calls.at(-1).parameters, { type: "user" });
  state.response = null;
  assert.equal(await cloud.regenerate(), undefined);
  assert.equal(calls.at(-1).method, "PUT");
  state.response = cloudUpid;
  await assert.rejects(cloud.regenerate(), {
    code: "response",
    outcomeUnknown: true,
  });
  state.response = {};
  await assert.rejects(cloud.dump("meta"), { code: "response" });
  await client.close();
});
test("Cloud-Init validation rejects incompatible modes, private keys, paths and unacknowledged replacement", async () => {
  const { client, calls, cloud } = cloudFixture();
  for (const config of [
    { networks: { 0: { ipv4: { mode: "dhcp", gateway: "192.0.2.1" } } } },
    { networks: { 32: { ipv4: { mode: "dhcp" } } } },
    { networks: { 0: { ipv6: { address: "192.0.2.1/24" } } } },
    { sshKeys: ["-----BEGIN PRIVATE KEY-----"] },
    { custom: { user: "local:snippets/../secret" } },
    { custom: { user: "local:snippets/user.yaml" } },
    { dns: ["invalid"] },
  ]) {
    assert.throws(() => cloud.configure(config), { code: "validation" });
  }
  await assert.rejects(cloud.dump("vendor"), { code: "validation" });
  await assert.rejects(cloud.attachDrive("ide2", "bad,storage"), {
    code: "validation",
  });
  assert.equal(calls.length, 0);
  await assert.rejects(cloud.regenerate({ signal: AbortSignal.abort() }), {
    code: "cancelled",
    outcomeUnknown: false,
  });
  await client.close();
  await assert.rejects(cloud.configure({ username: "debian" }), {
    code: "closed",
  });
});
test("Cloud-Init drive attach guards vacant slots, references remain explicit", async () => {
  const { client, calls, cloud, state } = cloudFixture();
  state.responses = [{ digest: "a".repeat(40) }, null];
  await cloud.attachDrive("ide2", "local-lvm");
  assert.equal(calls.at(-1).parameters.ide2, "local-lvm:cloudinit,media=cdrom");
  state.responses = [{ digest: "a".repeat(40) }, null];
  await cloud.configure(
    {
      custom: {
        user: "local:snippets/user.yaml",
        vendor: "local:snippets/vendor.yaml",
      },
    },
    { allowUserDataReplacement: true },
  );
  assert.equal(
    calls.at(-1).parameters.cicustom,
    "user=local:snippets/user.yaml,vendor=local:snippets/vendor.yaml",
  );
  await client.close();
});
