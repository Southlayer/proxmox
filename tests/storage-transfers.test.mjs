import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ProxmoxClient, auth } from "../dist/index.js";
const upid = "UPID:pve01:00000001:00000001:65000000:download:local:sdk@pve:";
/** Captures native transfers and consumes upload streams without any external service. */
function fixture(responses = []) {
  const calls = [];
  const client = new ProxmoxClient({
    endpoint: "https://example.invalid",
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    transport: {
      /** Models native request consumption using the supplied one-shot stream. */
      async request(options) {
        const call = { ...options };
        if (options.body) {
          const chunks = [];
          for await (const chunk of options.body.createStream()) {
            chunks.push(chunk);
          }
          call.upload = Buffer.concat(chunks);
        }
        calls.push(call);
        return responses.shift() ?? upid;
      },
    },
  });
  return {
    client,
    calls,
    content: client.nodes.get("pve01").storage.get("local").content,
  };
}

test("native downloads preserve certificate validation, checksums and independent task semantics", async () => {
  const { client, content, calls } = fixture([
    [{ template: "debian.tar.zst", future: true }],
    upid,
    upid,
  ]);
  try {
    const catalogue = await content.availableTemplates();
    assert.equal(catalogue[0].raw.future, true);
    await content.downloadTemplate("debian.tar.zst");
    const task = await content.download({
      url: "https://downloads.example/debian.iso",
      filename: "debian.iso",
      content: "iso",
      checksum: "a".repeat(64),
      checksumAlgorithm: "sha256",
    });
    assert.equal(task.info.upid, upid);
    assert.deepEqual(calls[1].parameters, {
      storage: "local",
      template: "debian.tar.zst",
    });
    assert.equal(calls[2].parameters["verify-certificates"], true);
    assert.equal(calls[2].parameters["checksum-algorithm"], "sha256");
    assert.equal(calls[2].parameters.checksumAlgorithm, undefined);
    assert.deepEqual(calls[2].path, [
      "nodes",
      "pve01",
      "storage",
      "local",
      "download-url",
    ]);
  } finally {
    await client.close();
  }
});

test("uploads use ordered native multipart fields and preserve binary file data without snippet endpoints", async () => {
  const directory = mkdtempSync(join(tmpdir(), "pvekit-upload-"));
  const path = join(directory, "source.bin");
  const bytes = Buffer.from([0, 255, 13, 10, 10, 1, 2]);
  writeFileSync(path, bytes);
  const { client, content, calls } = fixture();
  try {
    assert.equal(
      (
        await content.upload({
          overwrite: true,
          path,
          filename: "debian.iso",
          content: "iso",
          checksum: "a".repeat(64),
          checksumAlgorithm: "sha256",
          maxBytes: bytes.length,
        })
      ).info.upid,
      upid,
    );
    const call = calls[0];
    assert.equal(call.body.byteLength, call.upload.length);
    assert.equal(call.upload.includes(bytes), true);
    const text = call.upload.toString("latin1");
    assert.ok(
      text.indexOf('name="content"') <
        text.indexOf('name="checksum-algorithm"'),
    );
    assert.ok(
      text.indexOf('name="checksum-algorithm"') <
        text.indexOf('name="checksum"'),
    );
    assert.ok(
      text.indexOf('name="checksum"') <
        text.indexOf('name="filename"; filename="debian.iso"'),
    );
    assert.equal(text.includes(path), false);
    assert.equal(call.parameters, undefined);
    assert.deepEqual(call.path, [
      "nodes",
      "pve01",
      "storage",
      "local",
      "upload",
    ]);
    assert.throws(() => call.body.createStream(), { code: "validation" });
  } finally {
    await client.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test("transfer validation rejects unsafe URLs, filenames, mismatched checksums and bounded file violations", async () => {
  const directory = mkdtempSync(join(tmpdir(), "pvekit-upload-invalid-"));
  const path = join(directory, "source.iso");
  writeFileSync(path, Buffer.alloc(10));
  const { client, content, calls } = fixture();
  try {
    for (const changes of [
      { url: "file:///etc/passwd" },
      { url: "https://user:secret@example.invalid/x.iso" },
      { url: "https://example.invalid/x.iso#fragment" },
      { filename: "../x.iso" },
      { filename: "script.sh" },
      { checksum: "abc", checksumAlgorithm: "sha256" },
      { checksumAlgorithm: "sha256" },
      { content: "snippets" },
      { "verify-certificates": false },
    ]) {
      await assert.rejects(
        content.download({
          url: "https://example.invalid/x.iso",
          filename: "x.iso",
          content: "iso",
          ...changes,
        }),
        (error) =>
          error.code === "validation" && !error.message.includes("secret"),
      );
    }
    for (const changes of [
      { overwrite: undefined },
      { overwrite: false },
      { maxBytes: 9 },
      { maxBytes: 0 },
      { path: directory },
      { path: join(directory, "missing-secret") },
      { content: "snippets" },
      { filename: 'evil".iso' },
    ]) {
      await assert.rejects(
        content.upload({
          overwrite: true,
          path,
          filename: "x.iso",
          content: "iso",
          ...changes,
        }),
        (error) =>
          error.code === "validation" &&
          !error.message.includes("missing-secret"),
      );
    }
    assert.equal(calls.length, 0);
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(
      content.upload(
        { path, filename: "x.iso", content: "iso", overwrite: true },
        { signal: controller.signal },
      ),
      { code: "cancelled" },
    );
    await client.close();
    await assert.rejects(
      content.upload({
        overwrite: true,
        path,
        filename: "x.iso",
        content: "iso",
      }),
      { code: "closed" },
    );
  } finally {
    await client.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test("upload configuration is snapshotted before asynchronous local file opening", async () => {
  const directory = mkdtempSync(join(tmpdir(), "pvekit-upload-snapshot-"));
  const path = join(directory, "source.iso");
  writeFileSync(path, Buffer.from("fixture"));
  const { client, content, calls } = fixture();
  try {
    const config = {
      overwrite: true,
      path,
      filename: "original.iso",
      content: "iso",
      maxBytes: 7,
    };
    const operation = content.upload(config);
    config.filename = 'changed"\r\ninjected.iso';
    config.content = "snippets";
    config.maxBytes = 0;
    await operation;
    const text = calls[0].upload.toString("latin1");
    assert.ok(text.includes('filename="original.iso"'));
    assert.equal(text.includes("injected"), false);
    assert.equal(text.includes("snippets"), false);
  } finally {
    await client.close();
    rmSync(directory, { recursive: true, force: true });
  }
});
