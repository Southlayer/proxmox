# Foundation hardening status

## Phase 2 plan (in progress)

Monitoring slice implemented: lazy shared pollers, independent iterator return/
abort/timeout, finite retries, terminal log drain, bounded subscribers, observable
log reset and parser extension contracts. Fourteen focused monitoring tests pass;
full runtime/consumer verification follows before Phase 2 handoff.

Shared monitoring verification: all 54 tests, typecheck/build, documentation and
installed package consumers pass. Poller scheduling, bounded queues, observer
isolation and finite retries were reviewed. No live integration or performance
benchmark result is claimed.

Task I/O slice completed: validated UPIDs and references, evidence-based status/
result, explicit DELETE cancellation, recent cluster/node-filtered task lists,
bounded log pages and native totals. Forty local/mock tests pass with build,
typecheck and documentation checks. Shared monitoring is the next slice.

Node slice completed: lazy collection/handles, node discovery entries, explicit
host status and CPU hardware metadata, preserving raw additional fields and
native metric units. 36 tests plus typecheck/build and documentation checks pass.

Cluster slice completed: typed status/resources/version, ACL-visible guest lookup,
next VMID and availability assertion. 34 tests, typecheck/build, documentation and
installed package consumers passed. Native schema revisions and limits are recorded
in compatibility.md; no live cluster was contacted.

1. Typed cluster status/resources, VM/CT discovery, VMID checks and version.
2. Lazy node handles and typed node summaries/status/hardware information.
3. Verified UPID handles, native task status/history/cancellation and log pages.
4. Shared bounded monitoring, local cancellation/deadlines, incremental log drain,
   parser extension contracts, package consumers and regression tests.

Official viewer/admin pages still return 403. Phase 2 contracts are being checked
against pinned pve-manager and pve-common upstream source; no live PVE is certified.

Completed within the approved lightweight client/session/transport architecture:

- Native HTTPS agent and request explicitly verify certificates; custom CA trust
  preserves hostname checks. Redirects and automatic retries remain disabled.
- Validated JavaScript options, credentials, headers, scalar parameters and safe
  path snapshots. Raw paths accept decoded arrays or encoded API-relative strings.
- Specific error subclasses retain existing base codes. Local validation exposes
  fixed field/reason details, never input values. Submitted writes with unreadable
  or ambiguous responses retain unknown outcomes.
- HTTP validation diagnostics preserve allowlisted ticket-parameter names in an
  immutable array while omitting arbitrary server keys, values and messages.
- Authentication configuration and private session state live in cohesive modules;
  auth index is a barrel. Shared login/refresh survives individual waiter
  cancellation. Close releases waiters and blocks pending dispatch.
- Public JSDoc now documents arguments, results, failures and lifecycle limitations.
  A tested compiler-API guard checks individual declarations across source,
  scripts, tests and examples.
- Private development package version is 0.1.0; zero mandatory runtime dependencies.
  One pinned development-only compiler-API package supports documentation checks.

## Verification

31 tests cover mocked authentication and local HTTPS fixtures, including TLS,
hostname validation, single-flight login/refresh, caller cancellation, shutdown,
runtime input validation, response consumption failures, safe errors and the
documentation guard.

Node 24.13.0 and 26.13.1 passed typecheck/build, all 31 tests, documentation and
formatting checks, and installed tarball consumers (JavaScript ESM/CommonJS,
strict TypeScript ESM/CommonJS, shared error/class identity and bundled JSDoc).
Reproducible installation, dependency audit (zero reported vulnerabilities), pack
inspection and whitespace checks were also run. Node 26 was obtained from the
official distribution and matched its published SHA-256 checksum.

## Limitations and deferred work

No live Proxmox installation was contacted; compatibility is not certified.
API viewer/admin documentation remain inaccessible (403); pinned upstream
contract revisions are recorded in compatibility.md.

MFA challenges are rejected safely; explicit MFA response and browser SSO flows
remain unsupported. Server-provided error messages/field contents are withheld
because they can echo sensitive data; safe local validation details are available.
Injected transports remain caller-owned and must honor signals to clean up I/O.
The documentation guard checks presence, not prose quality. No performance
benchmark or secure-memory-erasure claim is made.

Phase 2 and all higher-level resource families/subpaths remain deferred pending
explicit approval. No package publication, remote push or production operation
was performed.
