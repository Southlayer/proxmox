Guest processes remain separate from UPID tasks. A small sequential async polling
utility shares readiness/process deadline ownership without a universal execution
framework. Each explicit observer releases its timer; no idle work or process
termination is implicit. Direct exec/file responses have dedicated validators.
Proxmox-decoded process output is never decoded again; binary file Base64 is
validated once. Conservative resource limits remain subordinate to HTTP limits.
Native array parameters use repeated keys and are defensively snapshotted before
asynchronous authentication. No mandatory runtime dependency was added.

# Architecture decisions

Guest Agent handles reuse the VM scope and RawApi. Generic information commands unwrap
the native result envelope at the resource boundary and retain unknown properties
in typed raw fields. No capability cache, background loop or second transport is
introduced. Generic remote API failures remain ambiguous rather than parsing
untrusted remote text or inventing unavailable/unsupported/stopped classifications.

Phase 4 keeps native Cloud-Init parameters, generated JSON-compatible cloud-config
and opaque replacement documents distinct. No YAML parser/runtime dependency was
added: arbitrary YAML is preserved without parsing/merging; safe arbitrary merging
requires separate dependency approval. Native identity fields are incorporated in
generated user-data or incompatible replacements are rejected. Passwords are never
silently copied into custom user-data. Scripts are base64 guest files plus ordered
literal argv through one fail-fast guest runner, with no host execution.

Snippet deployment is an explicit optional application-owned write adapter, not an
invented API or bundled SSH implementation. It uses exclusive UUID filenames,
sequential bounded writes, cancellation/shutdown and safe partial-reference errors.
Existing cicustom families are preserved and configuration writes use a digest.
No cleanup or VM reboot is automatic. Local files are explicit bounded synchronous
reads; applications may supply bounded asynchronous reads externally.

Phase 3 composes lazy QEMU collections/handles with the existing RawApi and shared
Tasks registry. No second polling system, placement cache or runtime dependency
was introduced. Configuration POST preserves native null-or-UPID responses;
active reads send current=1, while desired/pending remain explicit. Pool placement
is a create/clone option because it is not an ordinary VM config field.

VMConfigBuilder and device value helpers are pure. Native scalar configs are
snapshotted; disk/NIC compounds have one serializer each. Compact CPU/disk/NIC
objects avoid a second mutable nested-builder hierarchy. Exact decimal integer
size parsing prevents silent byte rounding before native GiB allocation encoding.
Unwrapped native scalar fields cannot collide with typed/control ownership.

Adding disk/NIC slots reads desired config and writes with its digest, failing on
occupied slots or absent digests. Destructive volume removal needs destroy=true;
detach never enables force. Storage/backend capabilities and no-shrink checks are
enforced upstream, without an unsafe fallback. Import-from reads remote PVE
sources rather than creating an SDK host upload mechanism.

QEMU log parsers expose per-transfer phasePercent separately from aggregate
percent. Multi-disk counts and RAM retransmission prevent honest total progress;
parsers retain null instead of fabricating completion or ETA. They remain opt-in
extensions of the same bounded shared monitor.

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

Existing license and repository metadata are preserved. The initial public release
has occurred; subsequent external releases still require owner authorization. Source maps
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

SDN uses the existing RawApi/task registry with inert resource handles. Native
zone discrimination and one serializer per compound avoid dynamic proxies or a
generic resource inheritance hierarchy. IPv4/IPv6 syntax uses node:net; integer
comparison is used only for membership/range validation. No independent IPAM DB,
placement cache, background observer or additional runtime dependency exists.
Shared apply and pending reversion are explicit, never per-mutation side effects.

Host networking keeps native configuration, validation and response types in
focused node modules. It reuses the authenticated transport and existing task
registry. Pending metadata preserves the native envelope; no invented host
configuration digest, automatic apply or parallel networking stack is introduced.

Firewall resources compose scope-specific rules/options and verified reusable
objects. One rule serializer translates descriptive names to native parameters;
capability checks prevent pretending all scopes share endpoints. There is no
firewall engine, policy solver, tenant authorization system or parallel transport.
Pure FirewallRuleBuilder snapshots are useful for match composition; trivial
VNet/backend CRUD intentionally uses ordinary typed definitions instead of a
second builder hierarchy. No mandatory runtime dependencies were introduced.

Guest exec status reads now share a bounded client-owned PID registry, distinct
from UPID tasks. One native read and retained terminal evidence prevent QGA reaping
races. Explicit release/invalidation avoids an unbounded result cache or silent
LRU loss of consumed output. Subscriber polling deadlines are independent; no
registry polling timer or guest termination is introduced.

### Bounded native storage transfer

Storage upload extends the existing authenticated transport with an explicit
one-shot RequestBody. POST multipart metadata is validated before authentication;
the stream factory is invoked only after admission. A backpressured pipeline
checks exact byte length and shares existing TLS, concurrency, cancellation,
deadline and response limits. Stream or response failure destroys the request;
success retains normal keep-alive reuse. The storage resource owns the opened
file descriptor and closes it on completion/failure. No second HTTP stack or
mandatory runtime dependency is added. Custom transports receive the same explicit
stream descriptor and must consume it; they must not retry a submitted stream.

### Phase 7 resource boundaries

Cluster StorageDefinitions owns configuration, while NodeStorages/Storage owns
node-local availability and content. Content listing returns data rather than a
handle per volume. Explicit volume handles expose attributes and destruction;
existing QEMU disks remain the authority for guest attachment, move and import.
Backend validation uses a small verified whitelist rather than a generic plugin
framework. Native generated credential/configuration responses remain caller-owned
and sensitive, with no automatic logging.

Backups separates node/guest vzdump submission from cluster BackupJobs schedules.
Retention serialization is shared with storage configuration and explicit native
prune preview/execution. New backups/schedules disable native automatic pruning
unless callers explicitly enable it; schedule updates preserve existing policies.
Restore shares native QEMU create/archive and task infrastructure, with no live
restore or start. All handles remain lazy, with no caches or local scheduler.
Experimental native copying is documented rather than presented as stable support.

### Phase 8 Ceph boundaries

Ceph is a lazy requesting-node resource over the same RawApi/Tasks dependencies;
its status, topology, pools and filesystems can represent distributed cluster
state. Cluster flag endpoints remain explicitly cluster-scoped. No Ceph protocol,
SSH service, CLI fallback, scheduler, permanent metric collector or runtime
dependency is introduced.

MON/MGR/MDS share one small typed collection/handle because their verified
list/create/delete/service contracts align; the only conditional creation type
reflects MON addresses. Native first-monitor manager creation is documented rather
than duplicated. Service lifecycle always names an individual daemon, never an
implicit ceph.target.

OSD topology is traversed iteratively with cycle/duplicate detection and a
10,000-node bound, keeping native typed bucket/child references rather than
copying an entire second hierarchy. Native optional data stays optional; exact
units and raw fields are preserved. Pool utilization distinguishes the native
0–1 ratio from its explicit percentage conversion; rates are never calculated
from a single observation. PG/CRUSH administration is not inferred from CLI tools.

Destructive device/daemon/pool/filesystem operations require explicit intent.
Native upload overwrite, EC registration/profile cleanup, backup pruning and
CephFS cleanup defaults are exposed or overridden deliberately, never hidden.
Ceph pool replica/CRUSH changes alone perform a necessary preflight to reject
ignored EC settings and silent reductions/reset behavior; ordinary PG changes
avoid extra discovery. No native pool digest/transaction is fabricated. The
pinned stale-minimum updater case is rejected, not worked around with hidden
multi-write orchestration. Application coordination remains required.

### Integrated documentation toolchain

SDK builds and packed-consumer checks use the existing @typescript/native alias
(TypeScript 7); the owner's TypeDoc setup retains its compatible classic compiler
alias. Direct tool versions are pinned. Generated docs/api files are regenerated
by TypeDoc and excluded from Prettier rather than hand-edited. No SDK runtime
dependency or second source tree was introduced. See security.md for the remaining
development-only audit findings; an incompatible transitive override was rejected.

### Public API reference boundaries

TypeDoc documents all explicit package exports. Public response, option, parser
evidence and backend patch types are re-exported from their resource barrels.
Client-owned resource composition constructors use @internal for documentation;
their visibility and emitted declarations remain unchanged for compatibility.
Internal scopes and task monitors are not package exports. TypeDoc validation is
retained with warnings treated as errors.

The generation wrapper validates entry-point/output configuration, runs TypeDoc
only into docs/api, then rebuilds SUMMARY.md from all Markdown pages and checks
local file/heading links. Authored guides and the landing page are never generated.
Source links use main rather than an advancing commit hash, keeping regeneration
stable across documentation-only commits. GitBook uses docs as its content root.
CI has read-only permissions and uploads artifacts; it never commits or pushes.
No new documentation dependency or runtime dependency was introduced.

### Client-scoped TLS policy

`tls.ca` aliases the existing top-level CA capability; supplying both is rejected.
`tls.rejectUnauthorized` defaults to true on both the owned agent and each request,
including streaming storage uploads. False explicitly disables certificate and
hostname verification for that client only. Combining custom CA trust with false
is rejected to avoid implying trust enforcement. Injected transports reject TLS/CA
options because their trust and lifecycle remain caller-owned. No new dependency,
global mutation, insecure retry or automatic certificate discovery is introduced.
Fingerprint pinning and console connection transport remain unimplemented.

### Metrics and placement observation boundaries

QEMU metrics extends the existing RRD resource; status normalization, counter math
and demand-driven sampling are separate. A watcher retains one copied baseline
and constant-size averaging state; no idle polling, daemon or retry is introduced.
Placement separates CapacityProvider, pure eligibility/ranking and explicit caller
execution. It uses qualified identities and application reservations without
persistence. Missing required evidence fails closed. Fleet can reuse the provider
boundary/engine rather than duplicating algorithms or coupling independent clients.
Access administration reuses RawApi and explicit native schemas; token secrets are
privately retained only in a caller-owned one-time result container. No new runtime
or development dependencies were introduced by these features.

Native journal downloads opt into responseFormat=native-json rather than faking a
normal data envelope. Owned HTTPS transport bounds compressed input and decompressed
output independently with the existing response cap; gzip decode errors stay safe
SDK response errors. Default envelope behavior remains unchanged, and combining
native-json with responseEnvelope is rejected. No global decompressor/HTTP state
or runtime dependency is introduced.

## Metrics, placement and observation boundaries

Native RRD retrieval remains the single historical endpoint implementation.
Resource-specific normalizers retain original responses and missing values.
Demand-driven samplers retain one baseline, use monotonic elapsed time and avoid
request overlap. Consumers own iteration timing; independent samplers are not
silently combined with task polling, whose subscription semantics differ.

Placement separates a bounded read-only capacity provider from pure eligibility
and ranking. Physical/logical CPU, configured vCPU, observed host consumption,
allocated memory and storage content capabilities remain separate observations.
Application reservations are inputs rather than persisted SDK state. Fleet providers qualify identities and merge partial snapshots without copying
ranking algorithms. No placement result authorizes or reserves provisioning.

Console descriptors own sensitive metadata references only. Callers own sockets,
protocol framing and TLS/authentication, since native Node WebSocket does not
provide the required authenticated custom handshake options. No mandatory
WebSocket dependency or credential-in-browser workaround is introduced.

## Feature-freeze resource additions

Unified image/template catalogs compose existing cluster guest and storage content
resources, with inert handles and bounded discovery. Native prefix policies and
route maps use their verified separate views/sequence contracts and the established
property serializer. Native acknowledgement validation preserves ambiguous write
outcomes. Topology projects backend/routing references without retaining credentials
or conflating external backend names with local Ceph identity. The public inventory
is generated from explicit export barrels; it is not a wildcard export mechanism.
See architecture-review-cycle.md and feature-freeze-report.md for acceptance evidence.

Caller-verified global storage allocation identities are an optional provider
input shared by capacity totals and the existing placement/simulation engine.
They affect storage reservations only; CPU/RAM reservations stay node-qualified.
Unknown cross-cluster backend identity is an explicit warning rather than a
claim of unique physical capacity. No backend names are automatically equated.
