# Native consoles

`vm.console.vnc()` creates a QEMU noVNC-compatible proxy descriptor.
`vm.console.terminal({ serial: "serial0" })` creates a QEMU serial terminal proxy.
`container.console.terminal()` creates an LXC terminal proxy; `node.console.terminal()`
requests a privileged host terminal. Each call explicitly creates a native worker.
Guest methods require VM.Console; host terminals require Sys.Console on the node.
Never authorize node terminals merely because a tenant owns a guest.

```ts
const session = await vm.console.vnc();
try {
  const upgrade = session.websocket(); // Sensitive ticket query: never log.
  const credentials = session.credentials(); // Sensitive VNC password/ticket.
  // Supply these to your application-owned authenticated backend proxy.
} finally {
  session.close(); // Drops local references only; caller closes its own socket.
}
```

Descriptors do not open WebSockets. Native Node's browser-compatible WebSocket
constructor does not offer the HTTP auth-header and client-local TLS controls
needed here. No insecure credential-in-URL workaround or mandatory dependency is
introduced. A caller-owned backend transport must provide the trusted configured
origin, certificate/hostname verification (and any chosen CA), HTTP authentication,
native ticket query and protocol authentication. It must encode decoded path
segments exactly once, bound queues/buffers, enforce cancellation and close both
proxy directions on disconnect. SDK TLS settings do not configure that transport.

VNC/RFB authentication may use a separate native `password`; do not assume the
HTTP ticket is always the RFB password. Terminal proxies require the native
terminal framing/authentication protocol, rather than treating them as raw shell
WebSockets. This SDK supplies descriptors, not a terminal protocol implementation.
`vm.console.spice()` returns sensitive native remote-viewer configuration. The
pinned QEMU source expires the SPICE password after 30 seconds; do not persist it.
Other ticket expiry/session limits remain native and version-dependent; connect
promptly and recreate explicitly after expiry. No session lifetime is guaranteed.

HTTP authentication remains necessary in addition to vncticket. Browser clients
cannot freely supply authentication headers and must use a correctly authenticated
same-origin deployment or application-owned proxy. Authorize every session and
upgrade against tenant ownership; restrict target node, VMID and API origin.
Prevent query/cookie/ticket logging at browser, proxy and server layers. Do not
expose API tokens to browsers. Descriptors hide credentials from automatic JSON
and object inspection; explicit credential snapshots and SPICE data are sensitive.
Returned certificates are evidence only and are never automatically trusted.
Closing the client or descriptor does not revoke a remote worker or close a
caller-owned socket. No live console/protocol interoperability is claimed.

Malformed proxy creation descriptors report `outcomeUnknown: true`: the native
worker may already have started. Reconcile explicitly before creating another
session; no automatic resubmission is performed.

The pinned access-control source verifies PVEVNC short-lived tickets with a
maximum age of 40 seconds and a 20-second future-clock tolerance. This concerns
handshake acceptance, not an established console session lifetime. The ticket is
bound to username, resource path and port; connect promptly and request a fresh
descriptor explicitly after expiration. See the access-control revision in the
compatibility matrix. No renewal timer or socket ownership is implied.
