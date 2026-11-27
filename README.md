# PVEKit

Infrastructure Core preview of `@southlayer/proxmox`, a server-side Node 24/26 SDK.
Version 0.1.0 is private pending license and release approval.

```js
import { ProxmoxClient, auth } from "@southlayer/proxmox";

const client = new ProxmoxClient({
  endpoint: "https://pve.example.com:8006",
  auth: auth.token({ id: "sdk@pve!automation", secret: process.env.PVE_TOKEN }),
});
try {
  console.log(await client.version());
} finally {
  await client.close();
}
```

Infrastructure reads are explicit and lazy:

```js
const quorum = await client.cluster.status();
const guests = await client.cluster.guests(); // visible QEMU and LXC only
const guest = await client.cluster.findGuest(100); // fresh node snapshot
const vmid = await client.cluster.nextVmid(); // not a reservation
await client.cluster.assertVmidAvailable(vmid); // throws if unavailable or disallowed
```

Discovery is ACL-filtered. An absent guest does not prove global nonexistence.
VMID allocation requires external coordination; node snapshots can become stale
after migration. `version()` validates and returns typed version/release/repoid.

```js
const nodes = await client.nodes.list();
const node = client.nodes.get("pve01"); // synchronous, no network
const summary = await node.info(); // discovery entry; may be absent
const status = await node.status(); // Sys.Audit on /nodes/pve01
const cpu = await node.hardware(); // CPU metadata from node status
```

Memory values are bytes, uptime is seconds, and CPU utilization is a ratio.
Additional status data (kernel, boot, rootfs, load and swap) remains in `status.raw`.
PCI, disk and guest management are outside this phase.

Existing tasks are restored without resubmitting work:

```js
const task = client.tasks.fromUPID(upid);
const restored = client.tasks.fromReference(task.toJSON());
const status = await restored.status();
const page = await restored.logs({ offset: 0, limit: 50 });
const next = await restored.logs({ offset: page.nextOffset, limit: 50 });
const recent = await client.tasks.list(); // recent cluster snapshot; no upstream filters
const history = await client.nodes
  .get("pve01")
  .tasks.list({ vmid: 100, source: "all" });
// await restored.cancel(); // explicit remote DELETE; does not guarantee the task stopped
```

Stopped tasks require exit evidence: OK and WARNINGS succeed; missing or unreadable
exit evidence remains unknown. Log pages are bounded to 1–1000 lines; native
empty/unreadable-file placeholders are not emitted as real output. Log/exit text
may contain secrets. Raw `responseEnvelope: true` preserves native pagination
metadata; data-only injected transports work but totals are unavailable.

```js
const task = client.tasks.fromUPID(upid);
await task.wait({
  interval: 2000,
  timeout: 300_000,
  signal,
  onProgress: (progress) => console.log(progress.percent), // null unless reliable evidence exists
});
for await (const event of task.watch({ signal })) {
  if (event.type === "terminal") console.log(event.data.state);
}
```

Monitoring shares one active poller per task, has bounded observer queues and
stops when the last observer exits. Timeouts/abort stop local observation;
remote cancellation remains explicit. See [task contracts and limits](docs/tasks.md)
for log reset, late-subscriber, parser and backpressure semantics.

CommonJS uses `const { ProxmoxClient, auth } = require('@southlayer/proxmox')`.
Type declarations are bundled; raw responses are `unknown` and need validation.
Use `client.raw.get(['nodes', nodeName, 'status'])`; each path segment is decoded
input, encoded once. `post`, `put`, and `delete` accept the same path array and
`{ parameters, signal }`. GET/DELETE encode query parameters; POST/PUT use forms.
Raw writes can be destructive and return native data, including bare UPIDs.

Raw paths also accept strings such as `'/nodes/pve01/status'`, relative to the
API root. String segments are percent-decoded once and safely re-encoded; arrays
contain decoded segments. Absolute URLs, traversal, queries and fragments in
path strings are rejected. Supply query values using `parameters`.

Query filtering blocks exact, case-insensitive credential keys: `password`,
`cipassword`, `secret`, `ticket`, `CSRFPreventionToken`, `Authorization`,
`Cookie`, and `token`. Native names such as `tokenid` remain available.
The SDK cannot infer whether arbitrary native parameters contain sensitive
values; callers must keep secrets out of all query parameters.

Errors remain instances of `ProxmoxError` with stable codes and now expose
specific subclasses. `ProxmoxValidationError.field/reason` contain fixed safe
diagnostics, never supplied values. Submitted writes with malformed, oversized,
interrupted or unsuccessful non-auth responses conservatively report
`outcomeUnknown: true`. Reconcile remote state before resubmitting. Pre-dispatch
validation, abort and shutdown failures have known local outcomes.

Password sessions: `auth.password({ username: 'sdk@customrealm', password })`.
Login occurs lazily, refreshes on demand with a one-minute safety skew, and is
single-flight. Cancelling a login waiter does not cancel login needed by other
callers. Close releases local waiters and prevents later dispatch. Caller-owned
transports are never closed by the SDK and must honor signals for their cleanup.
Existing sessions use `auth.ticket({ ticket, csrfToken, expiresAt })`;
optional `renewAs` explicitly enables ticket renewal. MFA and interactive SSO
are currently rejected; no challenge ticket is installed as a session.

Transport settings: `ca` supplies a PEM trust root, `timeoutMs` defaults to 15000,
`maxResponseBytes` to 1 MiB and `concurrency` to 16. Excess requests fail immediately.
Timeout/abort stops local waiting; remote writes may still execute. No retries.
`ProxmoxError.code`, `.status`, and `.outcomeUnknown` provide safe failure metadata.
Server messages and field values are withheld because they may echo secrets.
`ProxmoxApiError.validationFields` retains only allowlisted ticket-parameter names;
arbitrary upstream keys are omitted. See [error diagnostics](docs/errors.md).

See [compatibility](docs/compatibility.md), [architecture](docs/architecture.md),
[progress and limitations](docs/implementation-status.md), and
[security](docs/security.md). QEMU, LXC management, storage and Cloud-Init APIs
remain deferred to later phases.

Development: `npm ci --ignore-scripts`, `npm run typecheck`, `npm test`,
`npm run docs:check`, `npm run lint`, `npm run test:package`.

The documentation guard walks TypeScript's supported compiler AST and requires
JSDoc summaries for authored functions, methods, constructors, accessors, types,
interfaces, public properties and exported constants. It checks source, scripts,
tests and examples; prose quality and completeness still require human review.
