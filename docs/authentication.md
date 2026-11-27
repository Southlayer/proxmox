# Authentication

Credential helpers create validated local snapshots; they never log in, connect
or start timers. Authentication is lazy on the first explicit API call. Treat
credential configuration objects themselves as sensitive and keep them out of logs.

```ts
import { ProxmoxClient, auth } from "@southlayer/proxmox";
const client = new ProxmoxClient({
  endpoint: "https://pve.example.com:8006",
  auth: auth.token({ id: "automation@pve!sdk", secret: tokenSecret }),
});
try {
  console.log(await client.version());
} finally {
  await client.close();
}
```

Tokens use the native PVEAPIToken authorization header, never query parameters,
ticket requests or unnecessary CSRF tokens. Prefer privilege-separated API tokens
with the minimum effective ACLs needed by the application. Some native root-only
administrative endpoints do not accept an administrator-equivalent API token;
consult the resource's verified permission table instead of escalating implicitly.

## Password and ticket sessions

```ts
const credentials = auth.password({
  username: "automation@pve", // root@pam and password-compatible custom realms also work.
  password,
});
const existing = auth.ticket({ ticket, csrfToken, expiresAt });
```

Password sessions call native POST /access/ticket on demand, retain credentials
in memory for renewal, send PVEAuthCookie and attach CSRFPreventionToken on writes.
Concurrent requests share authentication/renewal; cancellation releases that caller
without cancelling authentication needed by other callers. Renewal uses native
ticket lifetime and safety-skew rules without an idle timer or infinite retry loop.

Ticket sessions require a CSRF token for writes. `expiresAt` is epoch milliseconds;
unknown expiry is not invented. Renewal of supplied tickets is off unless a fully
qualified `renewAs` identity is explicitly configured. Native server validation
remains authoritative. Credentials/tickets are never persisted automatically.

Interactive browser SSO, WebAuthn and explicit MFA response flows are not
implemented. Challenge tickets are not treated as successful authentication;
use a separately supported authenticated flow instead of attempting to bypass MFA.
The public client does not expose a fabricated login/SSO completion method.

## Trust and lifecycle

```ts
import { readFileSync } from "node:fs";
const client = new ProxmoxClient({
  endpoint: "https://pve.example.com:8006",
  ca: readFileSync("./trusted-pve-ca.pem", "utf8"),
  auth: credentials,
});
// Use the same try/finally client.close() ownership pattern as above.
```

Custom CA roots are trusted application deployment input; HTTPS certificate and
hostname checks remain enabled. No global TLS setting or dispatcher is mutated.
Never accept arbitrary customer origins, CA roots or credentials in a shared
service without application authorization/SSRF controls.

Close releases owned transport resources and local waiters and drops session
references; it does not cancel remote work or promise secure erasure of JavaScript
strings. Caller-owned injected transports remain caller-owned. See
[security](security.md), [errors](errors.md) and [native contracts](compatibility.md).
