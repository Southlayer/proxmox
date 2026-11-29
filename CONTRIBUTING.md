# Contributing

Use Node.js 24 or 26 and `npm ci --ignore-scripts`. Preserve strict TypeScript,
zero mandatory runtime dependencies, explicit side effects and native API contracts.
Read AGENTS.md before changing resources. Add focused regression tests and JSDoc,
record pinned upstream schemas and privileges in docs/compatibility.md, and update
guides/API reference alongside functionality.

Run typecheck, build, tests, lint, docs:generate, docs:check, test:package, full and
runtime-only audit, and npm pack --dry-run. Keep audit findings visible. Never
weaken checks to obtain green CI. Live tests require an explicitly authorized
disposable environment and dedicated fixtures; production infrastructure is excluded.
Use focused Conventional Commits with mandatory scope. Exclude secrets, private
certificates, .env and IDE files. Publication, tags and release actions require owner
authorization; submitting code does not authorize infrastructure operations.
