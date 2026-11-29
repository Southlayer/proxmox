# Native external metric servers

`client.metricServers` configures Proxmox's native exporters, not an SDK-owned
monitoring service. `list()` requires Sys.Audit on `/`; create/configure/enable/delete
require Sys.Modify. Handles are inert until an explicit remote operation.

```typescript
await client.metricServers.create("influx", {
  type: "influxdb",
  server: "metrics.example.com",
  port: 8086,
  influxdbproto: "https",
  organization: "infra",
  bucket: "proxmox",
  token: influxToken,
  "verify-certificate": true,
});
await client.metricServers.get("influx").setEnabled(false);
```

Graphite supports native UDP/TCP/path and timeout options; InfluxDB supports native
UDP/HTTP/HTTPS, organization/bucket, token, API prefix, batch size and remote TLS
verification. Select HTTPS and preserve certificate verification for credentials.
The native default protocol is UDP; configuring a token does not automatically
change that protocol. Explicit HTTP or disabled verification weakens remote trust.
SDK client TLS options concern the management API, not Proxmox's outbound exporter.

Native create/update operations test destination connectivity from Proxmox and may
contact the external endpoint. Server names are trusted application configuration.
Token values are sent only in explicit writes, are not cached by resource handles,
and are removed from info() responses. Caller input/request snapshots are sensitive;
never log them. Deletion removes configuration, not external monitoring history.
No external monitoring library or runtime dependency is required. Live exporter
interoperability remains unverified without an authorized disposable environment.
