# PVEKit

Foundation preview of `@southlayer/proxmox`, a server-side Node 24/26 SDK.
The package is private pending license and release approval.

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

CommonJS uses `const { ProxmoxClient, auth } = require('@southlayer/proxmox')`.
Type declarations are bundled; raw responses are `unknown` and need validation.
Use `client.raw.get(['nodes', nodeName, 'status'])`; each path segment is decoded
input, encoded once. `post`, `put`, and `delete` accept the same path array and
`{ parameters, signal }`. GET/DELETE encode query parameters; POST/PUT use forms.
Raw writes can be destructive and return native data, including bare UPIDs.

Password sessions: `auth.password({ username: 'sdk@customrealm', password })`.
Login occurs lazily, refreshes on demand with a one-minute safety skew, and is
single-flight. Existing sessions use `auth.ticket({ ticket, csrfToken, expiresAt })`;
optional `renewAs` explicitly enables ticket renewal. MFA and interactive SSO
are currently rejected; no challenge ticket is installed as a session.

Transport settings: `ca` supplies a PEM trust root, `timeoutMs` defaults to 15000,
`maxResponseBytes` to 1 MiB and `concurrency` to 16. Excess requests fail immediately.
Timeout/abort stops local waiting; remote writes may still execute. No retries.
`ProxmoxError.code`, `.status`, and `.outcomeUnknown` provide safe failure metadata.
Server messages and field errors are withheld because they may echo secrets.

See [compatibility](docs/compatibility.md), [architecture](docs/architecture.md),
[progress and limitations](docs/implementation-status.md), and
[security](docs/security.md). Higher-level resource APIs are not exported yet.

Development: `npm ci --ignore-scripts`, `npm run typecheck`, `npm test`,
`npm run docs:check`, `npm run lint`, `npm run test:package`.
