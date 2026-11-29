import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:https";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import {
  HttpsTransport,
  ProxmoxClient,
  auth,
  VMConfigBuilder,
  disk,
  CloudInitBuilder,
} from "../dist/index.js";
import {
  ProxmoxError,
  ProxmoxResponseError,
  ProxmoxConnectionError,
  ProxmoxTimeoutError,
  ProxmoxCancellationError,
  ProxmoxApiError,
} from "../dist/index.js";

/** Generates an ephemeral localhost certificate for the local TLS fixture. */
function createTestCertificate() {
  const directory = mkdtempSync(join(tmpdir(), "pvekit-tls-"));
  const key = join(directory, "key.pem");
  const cert = join(directory, "cert.pem");
  execFileSync(
    "openssl",
    [
      "req",
      "-x509",
      "-newkey",
      "rsa:2048",
      "-nodes",
      "-keyout",
      key,
      "-out",
      cert,
      "-days",
      "1",
      "-subj",
      "/CN=localhost",
      "-addext",
      "subjectAltName=DNS:localhost",
    ],
    { stdio: "ignore" },
  );
  return { key: readFileSync(key), cert: readFileSync(cert) };
}

/** Implements deliberately varied upstream responses without external traffic. */
async function respondToTestRequest(incomingRequest, response) {
  if (incomingRequest.url.endsWith("/pagination")) {
    response.end('{"data":[],"total":0}');
    return;
  }
  if (incomingRequest.url.endsWith("/slow-body")) {
    response.writeHead(200);
    response.flushHeaders();
    response.write('{"data":');
    return;
  }
  if (incomingRequest.url.endsWith("/interrupted")) {
    response.writeHead(200, { "content-length": "1000" });
    response.write('{"data":');
    // Abort only after headers and the first bytes are on their way.
    setImmediate(() => response.destroy());
    return;
  }
  if (incomingRequest.url.endsWith("/wait")) {
    return;
  }
  if (incomingRequest.url.endsWith("/redirect")) {
    response.writeHead(302, { location: "https://example.invalid" });
    response.end();
    return;
  }
  if (incomingRequest.url.endsWith("/large")) {
    response.end("x".repeat(2000));
    return;
  }
  if (incomingRequest.url.endsWith("/missing")) {
    response.end("{}");
    return;
  }
  if (incomingRequest.url.endsWith("/null")) {
    response.end('{"data":null}');
    return;
  }
  if (incomingRequest.url.endsWith("/empty")) {
    response.end();
    return;
  }
  if (incomingRequest.url.endsWith("/malformed")) {
    response.end('{"data":');
    return;
  }
  const statusMatch = incomingRequest.url.match(/\/status\/(400|401|403|500)$/);
  if (statusMatch) {
    response.writeHead(Number(statusMatch[1]));
    response.end(
      '{"errors":{"password":"sensitive-fixture","sensitive-fixture":"unknown field"}}',
    );
    return;
  }
  let body = "";
  for await (const chunk of incomingRequest) {
    body += chunk;
  }
  response.end(
    JSON.stringify({
      data: { url: incomingRequest.url, method: incomingRequest.method, body },
    }),
  );
}

/** Starts a local HTTPS server with explicit owned-pool teardown in the test. */
async function startTestServer(handler = respondToTestRequest) {
  const certificate = createTestCertificate();
  const server = createServer(certificate, handler);
  await new Promise((resolve) => server.listen(0, "localhost", resolve));
  const endpoint = `https://localhost:${server.address().port}`;
  return { server, endpoint, ca: certificate.cert.toString("utf8") };
}

test("native Cloud-Init uses verified HTTPS forms with one key encoding layer and no password query", async () => {
  const calls = [];
  /** Returns synchronous native completion while capturing only local fixture requests. */
  async function respond(request, response) {
    let body = "";
    for await (const chunk of request) {
      body += chunk;
    }
    calls.push({
      url: request.url,
      method: request.method,
      parameters: new URLSearchParams(body),
    });
    response.end(
      JSON.stringify({
        data: request.method === "GET" ? { digest: "a".repeat(40) } : null,
      }),
    );
  }
  const { server, endpoint, ca } = await startTestServer(respond);
  const client = new ProxmoxClient({
    endpoint,
    ca,
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
  });
  try {
    const key = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIFixture comment &= +";
    const config = new CloudInitBuilder()
      .username("debian")
      .password("fixture &= + password")
      .sshKey(key)
      .network(0, { ipv4: { mode: "dhcp" } })
      .build();
    const cloud = client.nodes.get("pve01").qemu.get(100).cloudInit;
    assert.equal(await cloud.configure(config), null);
    assert.equal(calls.shift().method, "GET"); // Ownership is read before digest-protected native writes.
    assert.equal(calls[0].url, "/api2/json/nodes/pve01/qemu/100/config");
    assert.equal(calls[0].method, "POST");
    assert.equal(
      calls[0].parameters.get("cipassword"),
      "fixture &= + password",
    );
    assert.equal(decodeURIComponent(calls[0].parameters.get("sshkeys")), key);
    assert.equal(calls[0].url.includes("password"), false);
    await cloud.regenerate();
    assert.equal(calls[1].method, "PUT");
    assert.equal(calls[1].url, "/api2/json/nodes/pve01/qemu/100/cloudinit");
  } finally {
    await client.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("Guest Agent HTTPS contracts preserve repeated argv, decoded output, binary bytes and HTTP limits", async () => {
  const calls = [];
  /** Independently models direct process/file responses; other agent commands are not involved. */
  async function respond(request, response) {
    let body = "";
    for await (const chunk of request) {
      body += chunk;
    }
    const url = new URL(request.url, "https://localhost");
    calls.push({
      url,
      method: request.method,
      form: new URLSearchParams(body),
    });
    let data = null;
    if (url.pathname.endsWith("/exec")) {
      data = { pid: 42 };
    }
    if (url.pathname.endsWith("/exec-status")) {
      data = { exited: 1, exitcode: 0, "out-data": "YWJj", "out-truncated": 0 };
    }
    if (url.pathname.endsWith("/file-read")) {
      data = {
        content: Buffer.alloc(512).toString("base64"),
        "bytes-read": 512,
        truncated: 1,
      };
    }
    response.end(JSON.stringify({ data }));
  }
  const { server, endpoint, ca } = await startTestServer(respond);
  const client = new ProxmoxClient({
    endpoint,
    ca,
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    maxResponseBytes: 1024,
  });
  const small = new ProxmoxClient({
    endpoint,
    ca,
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture" }),
    maxResponseBytes: 128,
  });
  try {
    const agent = client.nodes.get("pve01").qemu.get(103).agent;
    const result = await agent.exec("echo", ["a b", "x&y", ""]);
    assert.deepEqual(calls[0].form.getAll("command"), [
      "echo",
      "a b",
      "x&y",
      "",
    ]);
    assert.equal(result.stdout, "YWJj");
    assert.equal(result.stdoutTruncated, false);
    const read = await agent.files.readBinary("C:\\example.bin", {
      maxBytes: 512,
    });
    assert.equal(read.content.byteLength, 512);
    assert.equal(calls[2].url.searchParams.get("decode"), "0");
    await agent.files.writeBinary("C:\\example.bin", Uint8Array.of(0, 255));
    assert.equal(calls[3].form.get("content"), "AP8=");
    assert.equal(calls[3].form.get("encode"), "0");
    await assert.rejects(
      small.nodes
        .get("pve01")
        .qemu.get(103)
        .agent.files.readBinary("/test", { maxBytes: 512 }),
      { code: "response", outcomeUnknown: false },
    );
    await client.raw.get([
      "cluster",
      "firewall",
      "ipset",
      "web_ips",
      "2001:db8::/64",
    ]);
    assert.ok(calls.at(-1).url.pathname.endsWith("2001%3Adb8%3A%3A%2F64"));
  } finally {
    await client.close();
    await small.close();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("QEMU compounds, digests and UPIDs survive real HTTPS form encoding", async () => {
  const calls = [];
  /** Captures local fixture requests without retaining credentials or invoking actual PVE operations. */
  async function respond(request, response) {
    let body = "";
    for await (const chunk of request) {
      body += chunk;
    }
    calls.push({
      url: request.url,
      method: request.method,
      parameters: new URLSearchParams(body),
      csrf: request.headers.csrfpreventiontoken,
    });
    const upid = "UPID:pve01:00000001:00000001:65000000:qmcreate:100:sdk@pve:";
    response.end(JSON.stringify({ data: upid }));
  }
  const { server, endpoint, ca } = await startTestServer(respond);
  const client = new ProxmoxClient({
    endpoint,
    ca,
    auth: auth.token({ id: "sdk@pve!fixture", secret: "fixture-only" }),
  });
  try {
    const config = new VMConfigBuilder()
      .name("web-01")
      .disk(disk.scsi(0, { storage: "local-lvm", size: "20G", discard: true }))
      .bootOrder("scsi0")
      .build();
    assert.equal(
      (await client.nodes.get("pve01").qemu.create(100, config)).node,
      "pve01",
    );
    assert.equal(calls[0].url, "/api2/json/nodes/pve01/qemu");
    assert.equal(calls[0].method, "POST");
    assert.equal(calls[0].parameters.get("scsi0"), "local-lvm:20,discard=on");
    assert.equal(calls[0].parameters.get("boot"), "order=scsi0");
    assert.equal(calls[0].csrf, undefined);
    await client.nodes
      .get("pve01")
      .qemu.get(100)
      .configure({ description: "notes &= + é" }, { digest: "a".repeat(40) });
    assert.equal(calls[1].parameters.get("description"), "notes &= + é");
    assert.equal(calls[1].parameters.get("digest"), "a".repeat(40));
  } finally {
    await client.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

/** Verifies immediate overload rejection and close cleanup. */
async function verifyRequestCapacity(endpoint, ca) {
  // Admission is bounded without maintaining a waiting request queue.
  const singleRequestTransport = new HttpsTransport({
    endpoint,
    ca,
    concurrency: 1,
  });
  const pendingRequest = singleRequestTransport.request(
    { method: "GET", path: ["wait"] },
    {},
  );
  try {
    await assert.rejects(
      singleRequestTransport.request({ method: "GET", path: ["version"] }, {}),
      { code: "capacity" },
    );
  } finally {
    singleRequestTransport.close();
    await assert.rejects(pendingRequest, { code: "closed" });
  }
}

/** Distinguishes null data, empty success and malformed envelopes. */
async function verifyResponseEnvelopes(transport) {
  assert.deepEqual(
    await transport.request(
      { method: "GET", path: ["pagination"], responseEnvelope: true },
      {},
    ),
    { data: [], total: 0 },
  );
  // Empty, null and malformed responses have deliberately distinct meanings.
  assert.equal(
    await transport.request({ method: "GET", path: ["null"] }, {}),
    null,
  );
  assert.equal(
    await transport.request({ method: "GET", path: ["empty"] }, {}),
    undefined,
  );
  await assert.rejects(
    transport.request({ method: "GET", path: ["malformed"] }, {}),
    { code: "response" },
  );
}

/** Checks HTTP classification without retaining sensitive server messages. */
async function verifySafeHttpErrors(transport) {
  // Error categories retain status without exposing server-provided secrets.
  for (const [status, code] of [
    [400, "api"],
    [401, "authentication"],
    [403, "permission"],
    [500, "api"],
  ]) {
    await assert.rejects(
      transport.request(
        { method: "GET", path: ["status", String(status)] },
        {},
      ),
      (error) => {
        assert.equal(error.code, code);
        assert.equal(error.status, status);
        if (status === 400 || status === 500) {
          assert.deepEqual(error.validationFields, ["password"]);
          assert.ok(Object.isFrozen(error.validationFields));
        }
        assert.ok(!JSON.stringify(error).includes("sensitive-fixture"));
        return true;
      },
    );
  }
}

/** Checks segment encoding and native form/query serialization. */
async function verifyRequestEncoding(transport) {
  const result = await transport.request(
    {
      method: "POST",
      path: ["nodes", "a/b", "UPID:x"],
      parameters: { zero: 0, enabled: false, value: "a+b &" },
    },
    {},
  );
  assert.equal(result.url, "/api2/json/nodes/a%2Fb/UPID%3Ax");
  assert.equal(result.body, "zero=0&enabled=0&value=a%2Bb+%26");
  const queryResult = await transport.request(
    {
      method: "DELETE",
      path: ["query"],
      parameters: { enabled: false, count: 0, value: "a+b &" },
    },
    {},
  );
  assert.equal(
    queryResult.url,
    "/api2/json/query?enabled=0&count=0&value=a%2Bb+%26",
  );
  assert.equal(queryResult.body, "");
}

/** Checks redirect refusal, bounded responses, deadlines, abort and close. */
async function verifyResponseLimitsAndCancellation(transport) {
  await assert.rejects(
    transport.request({ method: "GET", path: ["redirect"] }, {}),
    { code: "api", status: 302 },
  );
  await assert.rejects(
    transport.request({ method: "GET", path: ["large"] }, {}),
    { code: "response" },
  );
  await assert.rejects(
    transport.request({ method: "GET", path: ["missing"] }, {}),
    { code: "response" },
  );
  await assert.rejects(
    transport.request({ method: "GET", path: ["wait"] }, {}),
    { code: "timeout" },
  );
  await assert.rejects(
    transport.request(
      { method: "GET", path: ["wait"], signal: AbortSignal.abort() },
      {},
    ),
    { code: "cancelled" },
  );
  const waiting = transport.request({ method: "POST", path: ["wait"] }, {});
  transport.close();
  await assert.rejects(waiting, { code: "closed", outcomeUnknown: true });
}

// Exercise the actual native HTTPS boundary and its resource ownership.
test("HTTPS trust, encoding, limits, redirect refusal, cancellation and close", async () => {
  const { server, endpoint, ca } = await startTestServer();
  const untrusted = new HttpsTransport({ endpoint });
  const transport = new HttpsTransport({
    endpoint,
    ca,
    timeoutMs: 100,
    maxResponseBytes: 1024,
  });
  try {
    await verifyRequestCapacity(endpoint, ca);
    await verifyResponseEnvelopes(transport);
    await verifySafeHttpErrors(transport);
    await assert.rejects(
      untrusted.request({ method: "GET", path: ["version"] }, {}),
      { code: "connection" },
    );
    await verifyRequestEncoding(transport);
    await verifyResponseLimitsAndCancellation(transport);
  } finally {
    transport.close();
    untrusted.close();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

// Every unreadable write response needs reconciliation, unlike a failed read.
test("submitted write outcomes remain unknown across HTTP and body failures", async () => {
  const { server, endpoint, ca } = await startTestServer();
  const transport = new HttpsTransport({
    endpoint,
    ca,
    maxResponseBytes: 1024,
  });
  try {
    for (const method of ["GET", "POST", "PUT", "DELETE"]) {
      for (const [path, ErrorClass] of [
        [["malformed"], ProxmoxResponseError],
        [["missing"], ProxmoxResponseError],
        [["large"], ProxmoxResponseError],
        [["interrupted"], ProxmoxConnectionError],
        [["status", "500"], ProxmoxApiError],
      ]) {
        await assert.rejects(
          transport.request({ method, path }, {}),
          (error) => {
            assert.ok(error instanceof ErrorClass);
            assert.ok(error instanceof ProxmoxError);
            assert.equal(error.outcomeUnknown, method !== "GET");
            assert.ok(!JSON.stringify(error).includes("sensitive-fixture"));
            return true;
          },
        );
      }
    }
  } finally {
    transport.close();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

// Verify classification while a response remains open, not only before headers.
test("body deadlines, caller cancellation and shutdown retain write ambiguity", async () => {
  const { server, endpoint, ca } = await startTestServer();
  const transport = new HttpsTransport({ endpoint, ca, timeoutMs: 100 });
  try {
    await assert.rejects(
      transport.request({ method: "POST", path: ["slow-body"] }, {}),
      (error) => {
        assert.ok(error instanceof ProxmoxTimeoutError);
        assert.equal(error.outcomeUnknown, true);
        return true;
      },
    );
    const controller = new AbortController();
    const cancelled = transport.request(
      { method: "PUT", path: ["slow-body"], signal: controller.signal },
      {},
    );
    const timer = setTimeout(() => controller.abort("sensitive-fixture"), 20);
    try {
      await assert.rejects(cancelled, (error) => {
        assert.ok(error instanceof ProxmoxCancellationError);
        assert.equal(error.outcomeUnknown, true);
        assert.ok(!JSON.stringify(error).includes("sensitive-fixture"));
        return true;
      });
    } finally {
      clearTimeout(timer);
    }
    const waiting = transport.request(
      { method: "DELETE", path: ["slow-body"] },
      {},
    );
    const closeTimer = setTimeout(() => transport.close(), 20);
    try {
      await assert.rejects(waiting, { code: "closed", outcomeUnknown: true });
    } finally {
      clearTimeout(closeTimer);
    }
  } finally {
    transport.close();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

// Global TLS environment settings must not override explicit SDK verification.
test("TLS verifies certificates and hostnames even with an insecure process default", async () => {
  const { server, endpoint, ca } = await startTestServer();
  const previous = process.env.NODE_TLS_REJECT_UNAUTHORIZED;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  const untrusted = new HttpsTransport({ endpoint });
  const address = server.address().address;
  const hostname = address.includes(":") ? `[${address}]` : address;
  const wrongHostname = new HttpsTransport({
    endpoint: `https://${hostname}:${server.address().port}`,
    ca,
  });
  try {
    await assert.rejects(
      untrusted.request({ method: "GET", path: ["version"] }, {}),
      ProxmoxConnectionError,
    );
    await assert.rejects(
      wrongHostname.request({ method: "GET", path: ["version"] }, {}),
      ProxmoxConnectionError,
    );
  } finally {
    if (previous === undefined) {
      delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
    } else {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = previous;
    }
    untrusted.close();
    wrongHostname.close();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("bounded multipart uploads share verified HTTPS transport and preserve exact bytes", async () => {
  const { Readable } = await import("node:stream");
  const chunks = [];
  let contentLength;
  /** Reads the bounded stream and acknowledges only after the entire multipart request. */
  async function respond(request, response) {
    contentLength = request.headers["content-length"];
    for await (const chunk of request) {
      chunks.push(chunk);
    }
    response.end('{"data":null}');
  }
  const { server, endpoint, ca } = await startTestServer(respond);
  const transport = new HttpsTransport({ endpoint, ca });
  const bytes = Buffer.alloc(2 * 1024 * 1024, 0xa5);
  let opened = 0;
  try {
    const result = await transport.request(
      {
        method: "POST",
        path: ["upload"],
        body: {
          byteLength: bytes.length,
          contentType: "multipart/form-data; boundary=pvekit-1234567890123456",
          /** Yields small buffers to verify the native stream accepts larger-than-response-limit input. */
          createStream() {
            opened++;
            return Readable.from(
              Array.from({ length: 32 }, () => bytes.subarray(0, 65536)),
              { objectMode: false },
            );
          },
        },
      },
      {},
    );
    assert.equal(result, null);
    assert.equal(opened, 1);
    assert.equal(Number(contentLength), bytes.length);
    assert.deepEqual(Buffer.concat(chunks), bytes);
    await assert.rejects(
      transport.request(
        {
          method: "GET",
          path: ["upload"],
          body: {
            byteLength: 1,
            contentType:
              "multipart/form-data; boundary=pvekit-1234567890123456",
            createStream: () => Readable.from([bytes]),
          },
        },
        {},
      ),
      { code: "validation" },
    );
  } finally {
    transport.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("multipart size mismatches and interrupted uploads retain unknown write outcomes", async () => {
  const { Readable } = await import("node:stream");
  /** Consumes available bytes without inventing a successful upload acknowledgement. */
  async function respond(request, response) {
    try {
      for await (const chunk of request) {
        assert.ok(chunk.length > 0);
      }
      response.end('{"data":null}');
    } catch {
      response.destroy();
    }
  }
  const { server, endpoint, ca } = await startTestServer(respond);
  const transport = new HttpsTransport({ endpoint, ca });
  try {
    for (const length of [1, 3]) {
      await assert.rejects(
        transport.request(
          {
            method: "POST",
            path: ["upload"],
            body: {
              byteLength: length,
              contentType:
                "multipart/form-data; boundary=pvekit-1234567890123456",
              /** Supplies deliberately incorrect lengths to exercise bounded streaming. */
              createStream() {
                return Readable.from([Buffer.from("ab")]);
              },
            },
          },
          {},
        ),
        (error) => error.outcomeUnknown === true,
      );
    }
  } finally {
    transport.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("upload deadlines and cancellation destroy local streams without retrying remote writes", async () => {
  const { Readable } = await import("node:stream");
  /** Deliberately does not consume/acknowledge a complete upload. */
  function respond(request, response) {
    request.pause();
    response.on("error", () => {});
  }
  const { server, endpoint, ca } = await startTestServer(respond);
  const transport = new HttpsTransport({ endpoint, ca, timeoutMs: 40 });
  try {
    for (const cancel of [false, true]) {
      const controller = new AbortController();
      let source;
      const operation = transport.request(
        {
          method: "POST",
          path: ["upload"],
          signal: controller.signal,
          body: {
            byteLength: 100,
            contentType:
              "multipart/form-data; boundary=pvekit-1234567890123456",
            /** Leaves the stream unfinished until transport cancellation destroys it. */
            createStream() {
              source = new Readable({
                /** Supplies one byte while intentionally withholding end-of-file. */
                read() {
                  if (!this.sent) {
                    this.sent = true;
                    this.push(Buffer.from("a"));
                  }
                },
              });
              return source;
            },
          },
        },
        {},
      );
      let timer;
      if (cancel) {
        timer = setTimeout(() => controller.abort(), 10);
      }
      try {
        await assert.rejects(operation, {
          code: cancel ? "cancelled" : "timeout",
          outcomeUnknown: true,
        });
        assert.equal(source.destroyed, true);
      } finally {
        clearTimeout(timer);
      }
    }
  } finally {
    transport.close();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

// Verify opt-out is confined to one owned pool and never falls back on trust failure.
test("explicit TLS opt-out is client-local and nested CA retains hostname checks", async () => {
  const { server, endpoint, ca } = await startTestServer();
  const insecure = new HttpsTransport({
    endpoint,
    tls: { rejectUnauthorized: false },
  });
  const secure = new HttpsTransport({ endpoint });
  const trusted = new HttpsTransport({ endpoint, tls: { ca } });
  const address = server.address().address;
  const hostname = address.includes(":") ? `[${address}]` : address;
  const mismatch = new HttpsTransport({
    endpoint: `https://${hostname}:${server.address().port}`,
    tls: { ca },
  });
  const previous = process.env.NODE_TLS_REJECT_UNAUTHORIZED;
  try {
    await insecure.request({ method: "GET", path: ["null"] }, {});
    await assert.rejects(
      secure.request({ method: "GET", path: ["null"] }, {}),
      ProxmoxConnectionError,
    );
    assert.equal(
      await trusted.request({ method: "GET", path: ["null"] }, {}),
      null,
    );
    await assert.rejects(
      mismatch.request({ method: "GET", path: ["null"] }, {}),
      ProxmoxConnectionError,
    );
    assert.equal(process.env.NODE_TLS_REJECT_UNAUTHORIZED, previous);
  } finally {
    for (const transport of [insecure, secure, trusted, mismatch]) {
      transport.close();
    }
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

// Reject ambiguous JavaScript configuration synchronously without copying sensitive values.
test("TLS rejects conflicting trust, malformed policies and ignored injected settings", () => {
  const endpoint = "https://localhost:8006";
  for (const options of [
    { tls: null },
    { tls: { rejectUnauthorized: "false" } },
    { tls: { ca: "" } },
    { ca: "sensitive-pem", tls: { ca: "sensitive-pem" } },
    { tls: { ca: "sensitive-pem", rejectUnauthorized: false } },
    { tls: { fingerprint: "unsupported" } },
  ]) {
    assert.throws(() => new HttpsTransport({ endpoint, ...options }), {
      code: "validation",
    });
  }
  assert.throws(
    () =>
      new ProxmoxClient({
        endpoint,
        auth: auth.token({ id: "sdk@pve!test", secret: "fixture" }),
        tls: {},
        transport: { request: async () => null },
      }),
    { code: "validation", field: "transport" },
  );
});

// Pure PEM inspection must never install trust or require another connection.
test("certificate chain inspection reports validity without modifying trust", async () => {
  const { inspectCertificateChain } = await import("../dist/index.js");
  const certificate = createTestCertificate();
  const pem = certificate.cert.toString("utf8");
  const entries = inspectCertificateChain(pem + pem);
  assert.equal(entries.length, 2);
  assert.ok(entries[0].subject.includes("localhost"));
  assert.ok(entries[0].notAfter > entries[0].notBefore);
  assert.match(entries[0].fingerprint, /^[0-9A-F:]+$/);
  assert.throws(() => inspectCertificateChain(pem + "garbage"), {
    code: "validation",
  });
});

// Native journal downloads are gzip JSON without an API envelope; both byte domains must be bounded.
test("native JSON downloads are explicit, gzip-bounded and retain secure transport defaults", async () => {
  const { gzipSync } = await import("node:zlib");
  /** Sends a native JSON array or a highly compressed oversized array. */
  function respond(request, response) {
    response.setHeader("content-encoding", "gzip");
    response.end(
      gzipSync(
        request.url.endsWith("/large")
          ? JSON.stringify(["x".repeat(4096)])
          : JSON.stringify(["fixture-line"]),
      ),
    );
  }
  const { server, endpoint, ca } = await startTestServer(respond);
  const transport = new HttpsTransport({
    endpoint,
    ca,
    maxResponseBytes: 1024,
  });
  try {
    assert.deepEqual(
      await transport.request(
        { method: "GET", path: ["journal"], responseFormat: "native-json" },
        {},
      ),
      ["fixture-line"],
    );
    await assert.rejects(
      transport.request({ method: "GET", path: ["journal"] }, {}),
      { code: "response" },
    );
    await assert.rejects(
      transport.request(
        { method: "GET", path: ["large"], responseFormat: "native-json" },
        {},
      ),
      { code: "response" },
    );
    await assert.rejects(
      transport.request(
        {
          method: "GET",
          path: ["journal"],
          responseFormat: "native-json",
          responseEnvelope: true,
        },
        {},
      ),
      { code: "validation" },
    );
  } finally {
    transport.close();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});
