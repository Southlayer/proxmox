# Foundation plan

Hardening slice 2: authentication is split into credential configuration and
private session state, with a barrel-only auth index. Runtime credentials are
validated and copied; local login waiters can cancel independently. Close
releases waiters and prevents dispatch after asynchronous auth. Session timing
uses named constants; zero runtime dependencies are retained.

Slice 2 verification: 28 local/mock tests, typecheck/build, formatting and packed
ESM/CommonJS/strict TypeScript consumers passed. Tests cover concurrent login,
independent cancellation, expired tickets/password renewal, MFA rejection,
credential snapshots, revoked credentials and shutdown with injected transports.

Hardening slice 1 completed: error subclasses preserve base codes, local validation
diagnostics use fixed identifiers, submitted writes retain unknown outcomes, TLS
verification is explicit, raw string paths are normalized safely, and credential
query filtering uses exact names. Thirteen local/mock tests, typecheck/build and
packed JS/TS consumer tests passed. Auth waiter cancellation and documentation
enforcement are the next slices; live PVE remains unverified.

## Focused hardening plan

1. Harden runtime/path validation, error subclasses and unknown write outcomes;
   verify HTTPS consumption and cancellation with local fixtures.
2. Split credential configuration from session management; isolate shared login
   waiters, validate credentials and prevent dispatch after shutdown.
3. Improve JSDoc with a supported compiler-API guard; set private version 0.1.0
   and verify packed consumers. Phase 2 remains paused.

4. Establish strict TypeScript build, package boundary and quality tooling.
5. Implement bounded HTTPS transport, safe errors and native requests.
6. Add token/ticket/password sessions and client, then contract/package tests.
7. Add CI and guarded publishing preparation; record verification results.

Higher-level resource families and their subpath exports are deferred to M2–M8.
Live Proxmox integration requires an explicitly authorized disposable cluster.

## Readability review

Transport now separates validation, scalar serialization, URL construction,
execution, bounded body consumption, envelope parsing and error classification.
Public request orchestration owns admission, deadline and cleanup. No runtime
dependency was added. Auth/client/test conditionals use explicit braces.

The initial foundation remains incomplete: MFA response flow, granular error
subclasses and full cancellation during shared login are deferred. No new SDK
features will be implemented until the refactored foundation is reviewed.

Verification: Node 24.13.0 typecheck/build, seven tests (mocked auth and local
HTTPS fixtures), packed ESM/CommonJS/strict-TS consumers, formatting, basic
documentation presence check, dependency audit (zero vulnerabilities), and
diff whitespace checks passed. The documentation script is a basic guard;
it does not yet enforce per-declaration JSDoc with a compiler API. Source JSDoc
was reviewed manually. No live cluster or performance benchmark was run.
