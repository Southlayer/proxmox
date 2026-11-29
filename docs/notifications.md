# Native notification management

`client.notifications` manages native `sendmail`, `smtp`, `gotify`, `webhook` and
`matchers` collections. Each supports list/get/create and explicit handle
info/configure/delete. Native routing remains authoritative. `targets()` returns
safe target summaries; `fields()` lists native matcher metadata. No SDK-owned
notification delivery service or background loop is introduced.

```typescript
await client.notifications.smtp.create("operations", {
  server: "smtp.example.com",
  "from-address": "pve@example.com",
  mailto: ["ops@example.com"],
  mode: "tls",
  password: smtpPassword,
});
await client.notifications.matchers.create("failures", {
  "match-severity": ["error"],
  target: ["operations"],
});
```

Endpoint configuration is sensitive, including URLs, header/body templates and
secret names. Native list/info results use wrappers: explicit `.configuration()`
returns a defensive sensitive snapshot; automatic JSON/Node inspection omits values.
`.close()` drops local references without revoking remote credentials. Explicit
writes are never cached, retried or logged. `notificationValue(name,value)` encodes
native header/secret compounds with base64 values. Array fields use repeated form
keys. Update `delete:[...]` and `digest` controls are explicit and collision-checked.

`notifications.test(name)` explicitly sends a native test notification and returns
the synchronous native acknowledgement, not a task or proof of recipient delivery.
Never invoke it without authorizing the remote side effect. TLS is SMTP's native
default; explicit insecure mode weakens transport confidentiality. Destination URLs
and servers are trusted deployment configuration and may reach Proxmox's network.

Native reads require mapping audit/modify permissions; targets/test also permit
Mapping.Use. Endpoint writes require Mapping.Modify on `/mapping/notifications`
and the native network privilege condition: Sys.AccessNetwork, or Sys.Audit plus
Sys.Modify on `/`. Matcher writes require Mapping.Modify. Native cluster-wide
notification expressions require the pinned supported cluster version; legacy
matching fields and expression are mutually exclusive. No live delivery or external
backend interoperability was tested without authorized infrastructure.
