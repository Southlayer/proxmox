# API stability and release readiness

The package remains pre-1.0 at the owner-selected version. No 1.0 qualification is
claimed. Existing public root/subpath imports are preserved. Additive resource
interfaces should remain compatible; intentional breaking changes require a clearly
identified release, Conventional Commit breaking marker and migration instructions.
After 1.0, Semantic Versioning requires major releases for incompatible public API
changes. Deprecations must be documented with a tested replacement and remain
available through the announced migration window; no unannounced removal policy.

Supported runtime majors are Node 24 and 26, independently checked using real
JavaScript ESM/native CommonJS and strict TypeScript consumers from npm tarballs.
Runtime support changes require explicit compatibility documentation and consumer
verification. Supported PVE endpoint coverage is the pinned version/source matrix;
newer fields are not proof of support on older releases.

Release preparation is reproducible: clean npm installation, strict typecheck/build,
unit/contracts/failure tests, documentation generation and checks, format checks,
packed independent consumers, full/runtime audit and artifact review on both
runtimes. Preserve public version until owner authorization. Review declarations,
entry points, changelog, dependency tree, license, packed files and secrets.
Live disposable integration, security review and explicit authorization are required
for stable 1.0 qualification. A green mocked suite alone is insufficient.

The existing manually dispatched publishing workflow uses an npm-publishing
environment, OIDC id-token permission and npm provenance. Owners must configure
GitHub environment protection and the matching npm Trusted Publisher externally;
source configuration does not establish that these controls are enabled. No token
is embedded and no workflow was dispatched by this implementation. Full audit
remains a release gate, including known documentation-tool findings.

## Migration from the preceding checkpoint

Existing VM status, RRD, builder, native task and resource methods remain available.
Fleet supplied clients are caller-owned by default; close() does not close them.
Fleet identities always include cluster registration IDs. Bulk results describe
callback completion, not task completion unless the callback awaited the task.
Declarative plans manage only supplied fields, require matching client/resource and
digest, and cannot be replayed after submission. Provisioning begins only on wait(),
never rolls back by deleting resources, and leaves reconciliation to applications.
Events are inferred observations, not reliable native event delivery. Topology
contains observed relationships and cannot certify outage impact.

The manually dispatched publication workflow now requires an independent Node
24/26 verification matrix before its protected publishing job. Default-disabled
integration validation and full audit remain gates; the known development audit
findings therefore continue to block publication rather than being suppressed.
No hosted workflow was dispatched.
