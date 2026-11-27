# Architecture decisions

Shared task monitoring has four focused pieces: an active-task registry, a
sequential poller, a bounded observer queue and an iterator that owns local
deadline/cancellation. Application callbacks never run in the poller. Consumers
share frozen evidence; parser snapshots prevent lifecycle mutation. The registry
contains no terminal history cache and starts no idle timers. A cooperative
event-loop yield between pages prevents fast local transports from starving
active readers without waiting indefinitely for slow readers.

Phase 2 validates unknown response fields before exposing typed data. Handles
remain inert; no migration-sensitive discovery cache is retained. Log requests
opt into native envelope metadata to retain total; ordinary raw calls still unwrap
data. UPIDs use the pinned upstream grammar, including nine-digit process-start
fields. No mandatory runtime dependency was added.

The core composes authentication, a transport interface and a small client. Native
Node HTTPS provides an owned keep-alive agent, custom CA trust and deterministic
destruction without a runtime dependency. No retries, logging or idle timers.
Admission rejects excess concurrent requests rather than maintaining a queue.
Raw results are unknown: callers must validate endpoint-specific responses.

Development tools: TypeScript 7.0.2 (Microsoft, Apache-2.0; native platform compiler
packages), Node type declarations (DefinitelyTyped, MIT), Prettier (MIT, formatting).
Registry metadata was inspected before installation; installs disable lifecycle
scripts and the lockfile/audit establish the dependency tree. No runtime packages.
Node 24 and 26 are LTS per https://nodejs.org/en/about/previous-releases (2026-11-27).
TypeScript stable verified via official download page and npm registry.

Existing license and repository metadata are preserved. The package stays private
until an owner-authorized release; no repository URL is invented. Source maps
are omitted from this initial package.

The documentation guard uses Microsoft's supported TypeScript 6 compiler API via
the pinned development-only alias `typescript-api@npm:typescript@6.0.3`. TypeScript
7.0.2 remains the build compiler; it does not expose that JavaScript compiler API.
Microsoft's [compiler API guide](https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API)
explicitly targets versions below 7. Version 6.0.3
is Apache-2.0, has no runtime dependencies or install lifecycle script, and its
registry publisher/repository metadata was reviewed. This one development package
avoids a linter dependency tree and a homegrown TypeScript parser. It never ships
as an SDK runtime dependency. Audit and lockfile review remain required.
Build commands invoke the TypeScript 7 package's compiler explicitly to avoid
binary-name collisions with the API-only alias. Unstable TypeScript 7 parser APIs
are deliberately not used for the documentation guard.
