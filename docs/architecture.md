# Architecture decisions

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

No license is selected. Package stays private; no remote URL is configured, so no
repository URL is invented. Source maps are omitted from this initial package.
