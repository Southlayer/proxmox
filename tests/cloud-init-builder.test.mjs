import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CloudInitBuilder, CloudInitDeploymentError } from "../dist/index.js";
import { cloudFixture, cloudUpid } from "./cloud-init-fixture.mjs";

/** Decodes the SDK's generated JSON-compatible YAML subset for golden structure tests; never parses arbitrary YAML. */
function generated(builder) {
  return JSON.parse(builder.toYaml().slice("#cloud-config\n".length));
}

test("Cloud-Init builder presets/snapshots are defensive and native config is directly consumable", async () => {
  const key = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFixture fixture";
  const builder = new CloudInitBuilder()
    .username("debian")
    .sshKeys([key, key])
    .dns(["1.1.1.1"])
    .network(0, { ipv4: { mode: "dhcp" } });
  const snapshot = builder.build();
  snapshot.native.networks[0].ipv4.mode = "invalid";
  assert.equal(builder.build().native.networks[0].ipv4.mode, "dhcp");
  const clone = CloudInitBuilder.from(builder.build()).network(1, {
    ipv6: { mode: "auto" },
  });
  assert.equal(builder.build().native.networks[1], undefined);
  assert.equal(clone.toProxmox().ipconfig1, "ip6=auto");
  const { client, cloud, calls } = cloudFixture();
  await cloud.configure(builder.build());
  assert.equal(calls.at(-1).parameters.ciuser, "debian");
  await client.close();
});
test("generated cloud-config has deterministic package/key merge and preserves native identity", () => {
  const key = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFixture fixture";
  const builder = new CloudInitBuilder()
    .username("debian")
    .sshKey(key)
    .upgrade(false)
    .packages(["curl", "git"])
    .packages(["git", "docker.io"])
    .packageUpdate(true)
    .timezone("Europe/Berlin")
    .hostname("web-01");
  assert.deepEqual(generated(builder), {
    packages: ["curl", "git", "docker.io"],
    package_update: true,
    timezone: "Europe/Berlin",
    hostname: "web-01",
    user: "debian",
    users: ["default"],
    ssh_authorized_keys: [key],
    package_upgrade: false,
  });
  assert.throws(() => builder.username("other"), { code: "validation" });
  assert.throws(() => builder.cloudConfig({ user: "other" }).toYaml(), {
    code: "validation",
  });
  assert.throws(
    () =>
      new CloudInitBuilder().password("sensitive-fixture").packages(["curl"]),
    (error) =>
      error.code === "validation" &&
      !JSON.stringify(error).includes("sensitive-fixture"),
  );
});
test("preset extension merges native lists/interfaces and rejects conflicts atomically", () => {
  const builder = new CloudInitBuilder()
    .username("debian")
    .dns(["1.1.1.1"])
    .network(0, { ipv4: { mode: "dhcp" } });
  builder.extend(
    new CloudInitBuilder()
      .dns(["1.0.0.1"])
      .network(1, { ipv6: { mode: "auto" } })
      .build(),
  );
  assert.deepEqual(builder.build().native.dns, ["1.1.1.1", "1.0.0.1"]);
  const before = builder.build();
  assert.throws(() => builder.extend({ native: { username: "other" } }));
  assert.deepEqual(builder.build(), before);
  assert.throws(() => builder.network("0", { ipv4: { mode: "dhcp" } }));
  assert.throws(() =>
    builder.network(0, { ipv4: { address: "192.0.2.1/24" } }),
  );
});
test("scripts retain exact bytes, permissions and literal environment; guest runner is ordered and fail-fast", () => {
  const script = "#!/bin/bash\nprintf '%s' \"$VALUE\"\n";
  const builder = new CloudInitBuilder()
    .script(script, { env: { VALUE: "x' $(touch /not-host)\nsecond" } })
    .runCommand("systemctl", "enable", "docker")
    .writeFile("/etc/example.conf", {
      content: "enabled=true\n",
      permissions: "0644",
    });
  const data = generated(builder);
  const installed = data.write_files.find((file) =>
    file.path.includes("script-"),
  );
  assert.equal(Buffer.from(installed.content, "base64").toString(), script);
  assert.equal(installed.permissions, "0700");
  const runner = Buffer.from(
    data.write_files.find((file) => file.path.endsWith("runner.sh")).content,
    "base64",
  ).toString();
  assert.ok(runner.startsWith("#!/bin/sh\nset -eu\n"));
  assert.ok(runner.includes("'systemctl' 'enable' 'docker'"));
  assert.ok(runner.indexOf("'/usr/bin/env'") < runner.indexOf("'systemctl'"));
  assert.ok(runner.includes("'\\''"));
  assert.throws(() => builder.runCommand("systemctl enable docker"));
  assert.throws(() => builder.script("echo missing-shebang"));
  assert.throws(() => builder.script(script, { env: { "INVALID-NAME": "x" } }));
  assert.throws(() =>
    builder.writeFile("/etc/example.conf", { content: "different" }),
  );
  assert.throws(() => builder.writeFile("/etc/../secret", { content: "x" }));
});
test("opaque YAML is preserved exactly and cannot be merged with generated/native identity directives", () => {
  const yaml = "#cloud-config\npackages:\n - curl\n";
  const builder = new CloudInitBuilder().yaml(yaml);
  assert.equal(builder.toYaml(), yaml);
  assert.throws(() => builder.packages(["git"]));
  assert.throws(() => builder.username("debian"));
  assert.throws(() => builder.yaml("#cloud-config\nother: true\n"));
  assert.throws(() =>
    new CloudInitBuilder().cloudConfig(
      JSON.parse('{"__proto__":{"polluted":true}}'),
    ),
  );
  assert.equal({}.polluted, undefined);
  const cyclic = {};
  cyclic.self = cyclic;
  assert.throws(() => new CloudInitBuilder().cloudConfig(cyclic));
});

test("MIME export encodes exact cloud-config content and large/deep generated inputs are rejected", () => {
  const builder = new CloudInitBuilder().packages(["curl"]);
  const mime = builder.toMime();
  const boundary = mime.match(/boundary="([^"]+)"/)[1];
  const encoded = mime
    .split(
      'Content-Disposition: attachment; filename="user-data.yaml"\r\n\r\n',
    )[1]
    .split(`\r\n--${boundary}--`)[0]
    .replaceAll("\r\n", "");
  assert.equal(Buffer.from(encoded, "base64").toString(), builder.toYaml());
  assert.throws(() =>
    new CloudInitBuilder().cloudConfig({ huge: "x".repeat(256 * 1024) }),
  );
  assert.throws(() => new CloudInitBuilder().yaml("x".repeat(256 * 1024 + 1)));
  let deep = "value";
  for (let index = 0; index < 20; index++) {
    deep = { child: deep };
  }
  assert.throws(() => new CloudInitBuilder().cloudConfig(deep));
});

test("identity and network replacement conflicts fail before writes; sparse/invalid inputs stay sanitized", () => {
  assert.throws(
    () =>
      new CloudInitBuilder()
        .username("debian")
        .cloudConfig({ users: [{ name: "other" }] }),
    { code: "validation" },
  );
  assert.throws(
    () =>
      new CloudInitBuilder()
        .network(0, { ipv4: { mode: "dhcp" } })
        .networkData("opaque"),
    { code: "validation" },
  );
  assert.throws(
    () => CloudInitBuilder.from({ native: {}, cloudConfig: null }),
    { code: "validation" },
  );
  assert.throws(
    () => CloudInitBuilder.from({ native: {}, commands: new Array(1) }),
    { code: "validation" },
  );
  assert.throws(() => new CloudInitBuilder().sshKeys(new Array(1)), {
    code: "validation",
  });
  const config = generated(
    new CloudInitBuilder().username("root").packages(["curl"]),
  );
  assert.equal(config.disable_root, false);
  assert.equal(config.user, "root");
  const unicode = new CloudInitBuilder().cloudConfig({
    text: "before\u0085\u2028\u2029after",
  });
  assert.ok(unicode.toYaml().includes("\\u2028"));
  assert.equal(generated(unicode).text, "before\u0085\u2028\u2029after");
});

test("malformed provider responses and config failures preserve safe partial-upload diagnostics", async () => {
  const { client, cloud, state } = cloudFixture();
  state.response = { digest: "a".repeat(40) };
  const config = new CloudInitBuilder().packages(["curl"]).build();
  await assert.rejects(
    cloud.configure(config, {
      provider: {
        /** Simulates an adapter returning an unrelated or unsafe volume. */
        async write() {
          return "outside:snippets/../sensitive-fixture";
        },
      },
      storage: "local",
      allowUserDataReplacement: true,
    }),
    (error) =>
      error instanceof CloudInitDeploymentError &&
      error.outcomeUnknown &&
      error.references.length === 0 &&
      !error.stack.includes("sensitive-fixture"),
  );
  state.responses = [{ digest: "a".repeat(40) }, {}];
  await assert.rejects(
    cloud.configure(config, {
      provider: {
        /** Models a successful exclusive upload followed by a malformed Proxmox config response. */
        async write(request) {
          return `${request.storage}:snippets/${request.name}`;
        },
      },
      storage: "local",
      allowUserDataReplacement: true,
    }),
    (error) =>
      error instanceof CloudInitDeploymentError &&
      error.stage === "configure" &&
      error.references.length === 1 &&
      error.outcomeUnknown,
  );
  await client.close();
});
test("local loads are explicit, bounded UTF-8 reads; missing paths, URLs, symlinks and oversize files fail safely", () => {
  const directory = mkdtempSync(join(tmpdir(), "pvekit-cloud-files-"));
  try {
    const script = join(directory, "setup.sh");
    writeFileSync(script, "#!/bin/sh\necho fixture\n");
    assert.equal(
      generated(new CloudInitBuilder().loadScript(script)).write_files.length,
      2,
    );
    const yaml = join(directory, "user.yaml");
    writeFileSync(yaml, "#cloud-config\npackages: [curl]\n");
    assert.equal(
      new CloudInitBuilder().loadYaml(yaml).toYaml(),
      "#cloud-config\npackages: [curl]\n",
    );
    writeFileSync(join(directory, "large"), "x".repeat(256 * 1024 + 1));
    symlinkSync(script, join(directory, "link"));
    for (const path of [
      join(directory, "missing-sensitive-path"),
      directory,
      join(directory, "large"),
      join(directory, "link"),
      "https://example.invalid/file",
    ]) {
      assert.throws(
        () => new CloudInitBuilder().loadYaml(path),
        (error) =>
          error.code === "validation" && !error.message.includes(directory),
      );
    }
  } finally {
    rmSync(directory, { recursive: true });
  }
});
test("explicit snippet provider uploads selected families, preserves unrelated refs and uses a digest", async () => {
  const { client, cloud, calls, state } = cloudFixture();
  const uploads = [];
  const provider = {
    /** Models exclusive atomic external storage writes, never a fabricated REST endpoint. */
    async write(request) {
      uploads.push(request);
      return `${request.storage}:snippets/${request.name}`;
    },
  };
  const config = new CloudInitBuilder()
    .username("debian")
    .packages(["curl"])
    .script("#!/bin/sh\necho guest\n")
    .build();
  assert.throws(() => cloud.configure(config), { code: "validation" });
  await assert.rejects(
    cloud.configure(config, { allowUserDataReplacement: true }),
    { code: "validation" },
  );
  assert.equal(calls.length, 0);
  state.responses = [
    {
      digest: "a".repeat(40),
      cicustom: "network=local:snippets/existing.yaml",
    },
    cloudUpid,
  ];
  const task = await cloud.configure(config, {
    provider,
    storage: "local",
    allowUserDataReplacement: true,
  });
  assert.equal(task.upid, cloudUpid);
  assert.equal(uploads.length, 1);
  assert.equal(JSON.parse(uploads[0].content.slice(14)).user, "debian");
  assert.ok(
    calls
      .at(-1)
      .parameters.cicustom.includes("network=local:snippets/existing.yaml"),
  );
  assert.equal(calls.at(-1).parameters.digest, "a".repeat(40));
  await client.close();
});
test("partial provider failures expose only safe completed references and never auto-delete files", async () => {
  const { client, cloud, state, calls } = cloudFixture();
  state.response = { digest: "a".repeat(40) };
  let writes = 0;
  const provider = {
    /** Fails after the first exclusive upload with intentionally sensitive native text. */
    async write(request) {
      if (++writes > 1) {
        throw new Error("sensitive-fixture");
      }
      return `${request.storage}:snippets/${request.name}`;
    },
  };
  const config = new CloudInitBuilder()
    .yaml("#cloud-config\n{}")
    .metaData("instance-id: fixture")
    .build();
  await assert.rejects(
    cloud.configure(config, {
      provider,
      storage: "local",
      allowUserDataReplacement: true,
    }),
    (error) =>
      error instanceof CloudInitDeploymentError &&
      error.references.length === 1 &&
      error.stage === "snippet" &&
      !error.stack.includes("sensitive-fixture"),
  );
  assert.equal(calls.length, 1);
  await client.close();
});
test("client shutdown and caller cancellation release provider waiters and block later config writes", async () => {
  for (const close of [false, true]) {
    const { client, cloud, state, calls } = cloudFixture();
    state.response = { digest: "a".repeat(40) };
    const started = Promise.withResolvers();
    const pending = Promise.withResolvers();
    const controller = new AbortController();
    const provider = {
      /** Simulates an adapter that completes late despite cancellation. */
      async write(request) {
        started.resolve(request);
        return pending.promise;
      },
    };
    const configuring = cloud.configure(
      new CloudInitBuilder().packages(["curl"]).build(),
      {
        provider,
        storage: "local",
        allowUserDataReplacement: true,
        signal: controller.signal,
      },
    );
    const request = await started.promise;
    if (close) {
      await client.close();
    } else {
      controller.abort();
    }
    await assert.rejects(
      configuring,
      (error) =>
        error instanceof CloudInitDeploymentError &&
        ["closed", "cancelled"].includes(error.code),
    );
    assert.equal(request.signal.aborted, true);
    pending.resolve(`${request.storage}:snippets/${request.name}`);
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(calls.length, 1);
    await client.close();
  }
});
