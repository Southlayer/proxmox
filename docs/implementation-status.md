# Foundation plan

1. Establish strict TypeScript build, package boundary and quality tooling.
2. Implement bounded HTTPS transport, safe errors and native requests.
3. Add token/ticket/password sessions and client, then contract/package tests.
4. Add CI and guarded publishing preparation; record verification results.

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
