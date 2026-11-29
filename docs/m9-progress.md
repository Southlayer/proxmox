# M9 / M9.1 / M10 progress

This is an incomplete implementation checkpoint, not milestone completion.

## Implemented and locally verified

M9.1 TLS: `TlsOptions`, `tls.ca`, `tls.rejectUnauthorized`, legacy top-level CA
compatibility, synchronous conflict validation, owned-agent/request isolation.
Custom CA with disabled verification is rejected. Injected transports reject TLS
settings rather than silently ignoring them. API requests and streamed uploads
share the same transport policy. No runtime dependencies or breaking signature
changes were added. Callers previously supplying ignored CA with injected transport
must move that trust configuration into their transport.

Node 24.13.0 on macOS: reproducible install, typecheck/build, 252 tests, JSDoc guard,
packed ESM/CommonJS and strict TypeScript consumers, generated API documentation
and local link validation pass. Pack dry run completed. Formatting retains an
existing package.json failure; the owner version/assertion edits remain untouched.
Audit still reports three moderate development-only findings in the existing
documentation toolchain. They are not suppressed. Node 26 has not been executed.

The original root-owned dependency directory is preserved at
`/tmp/pvekit-node_modules-preserved-20261129`; a clean install now occupies
node_modules. The initial install failed with EACCES before this workaround.

## Contract and infrastructure evidence

TLS uses Node's existing HTTPS verification behavior and has local self-signed CA,
hostname mismatch and simultaneous trusted/untrusted client regression coverage.
No new PVE endpoint has been introduced or verified. Official API viewer access
returned HTTP 403. Node's official release page confirms 24 and 26 LTS; the
TypeScript download page identifies stable major 7. Existing pinned tools remain.
No live infrastructure was contacted; no credentials or authorized lab were supplied.

## Outstanding work

M9 LXC, consoles, HA and replication remain unimplemented. M9.1 access/tokens,
metrics, advanced nodes, certificate operations, passthrough and the PBS proposal
remain outstanding. Certificate fingerprint trust semantics remain deferred.
M10 full architecture/contract review, integration harness, benchmarks, independent
Node 26 verification and full stabilization remain outstanding. No benchmark or
live-test result is claimed. No new subpath exports or release bump were made.
A 0.2.0 release remains a candidate only after feature and verification work.
No publication, push, tag, release or production operation was performed.
