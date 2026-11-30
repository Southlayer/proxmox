# Security and troubleshooting

Endpoints and CA roots are trusted application deployment settings. Applications
must authorize tenant requests and restrict deployment origins to prevent SSRF.
Never accept arbitrary customer endpoints, paths, credentials or raw API actions.
TLS and hostname validation are enabled by default. No redirects,
automatic retries, telemetry, logging or global dispatcher mutations occur.

Use least-privilege, privilege-separated API tokens. Keep credentials in a secret
manager; do not print auth objects. Close drops SDK session references but cannot
securely erase JavaScript strings. Supplied transport instances remain caller-owned.

Check `ProxmoxError.code`; certificate failures map to `connection`. Supply your
CA PEM rather than disabling TLS. `capacity` means reduce caller concurrency.
An unknown write outcome requires reconciliation before resubmitting.

TLS verification is explicitly enabled on the owned agent and each native
request. Custom trust roots do not disable hostname checks. Local tests exercise
untrusted roots, trusted custom CA, hostname mismatch, body cancellation and
write ambiguity. These tests are not live Proxmox integration tests.

Errors have specific subclasses while preserving stable base codes. Local
validation errors expose fixed field/reason identifiers without values; remote
error text is withheld. Non-auth HTTP failures on submitted writes are treated
conservatively as unknown outcomes. Resolve remote state before resubmitting.

Credential helpers and hand-authored authentication objects are validated.
Session secrets use private fields to reduce accidental object-inspection leaks;
authentication configuration objects still contain secrets and must not be logged.
Caller cancellation releases only that login waiter. Client shutdown releases all
waiters and prevents pending native dispatch; injected transports remain
caller-owned and must honor signals to stop their own I/O.

Known gaps: explicit MFA response flow and live Proxmox integration remain
unverified. No production-readiness or secure-memory-erasure claim is made.

Guest Agent execution/files/passwords bypass normal guest access controls. Never
expose this SDK directly to untrusted tenants. Guest paths never address SDK-host
files. File writes explicitly overwrite; freeze requires an application-owned
thaw/recovery plan. Local monitoring cancellation cannot terminate guest processes.
Output, file content and arguments are not attached to safe process-failure errors.

Networking/firewall changes are explicit privileged actions and can disconnect
management access. SDN apply/reversion and host pending reversion affect shared
configuration; coordinate all writers. Native aliases, groups and IP sets may be
cluster-shared. No SDK-level tenant isolation, global VNI policy or overlapping
subnet guarantee is implied. Review MAC/IP filters, DHCP/RA restrictions, backend
conntrack behavior and authorized forwarding. No automatic apply, Internet routing,
firewall disablement, destructive set cleanup or external backend access is added.

Native SDN concurrency tokens are distinct from API authentication credentials.
They persist without verified expiry/owner binding. Native DELETE requires a
lock-token query parameter; redact it in application/proxy/server request logs.
SDK lock JSON serialization excludes it. Force release is explicit administrative
recovery, never automatic. Client close does not secretly release remote locks.

### Storage transfer boundaries

Storage upload paths and remote download URLs are trusted application inputs,
never unrestricted tenant input. Uploads read regular SDK-host files explicitly,
with bounded file buffers and total transfer size; scripts are never executed.
Multipart framing forbids filename/field injection and excludes local paths.
Node-side URL downloads can probe privileged host networks. The SDK rejects
embedded URL credentials and keeps remote certificate verification enabled;
application-side URL allowlists and native permissions remain necessary. No
snippet-upload endpoint or automatic orphan/volume cleanup exists.

Native upload replaces existing destination filenames. The typed API requires
`overwrite:true` to acknowledge this explicitly; native API offers no atomic
create-only upload. Use application-owned unique names and coordination when
replacement must be avoided. A preflight list alone cannot guarantee safety.

Upload configuration and cancellation options are snapshotted before asynchronous
local file opening, so caller mutation cannot change validated multipart filenames,
content categories or byte limits during the request workflow.

### Ceph device administration

OSD creation requires explicit destroy:true and can irreversibly initialize remote
physical devices. Removal requires separate destroy:true; underlying LV/device
cleanup additionally requires cleanup:true and otherwise stays false. Marking out
or observing safe-to-destroy is not a data-loss/quorum safety guarantee. Native
ownership, in/up and permission checks remain authoritative. The SDK never wipes,
formats, restarts daemons, changes recovery flags or substitutes privileged
credentials automatically. Native OSD create/delete use the pinned root@pam
permission default; that is not equivalent to an arbitrary administrator token.

Ceph MON/MGR/MDS and filesystem/pool removal also require explicit destruction
intent. Native in-use and quorum/reference checks are never bypassed silently.
Proxmox storage registration and cleanup remain separate from Ceph pool creation
and deletion; EC profile and filesystem pool cleanup default off. Pool replica
reductions require opt-in, and the pinned native minimum-reset/skip case is
rejected instead of silently submitting an ineffective configuration. Preflight
and cmd-safety observations are nonbinding and cannot replace external
coordination or a reviewed operational procedure. Flags never acquire a lease or
automatically suppress/restore recovery, scrubbing, balancing or I/O.

## Documentation-tool audit limitation

The integrated TypeDoc 0.28.20/Markdown plugin 4.14.1 development chain currently
has three moderate audit findings through minimatch (including the two dependent
packages). Production-only auditing reports zero findings. The glob amplification
denial-of-service issue is tracked in
[GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249).

A patched minimatch 11.0.9 override was tested in isolation: auditing became clean,
but TypeDoc generation failed because its required matchOne API was removed. That
override was discarded; no patch, forced downgrade or audit suppression is used.
The full audit/CI security gate remains unresolved pending a compatible upstream
fix or an independently reviewed documentation-tool change. This does not add a
mandatory SDK runtime dependency. Avoid processing untrusted documentation globs.

### Explicit isolated-test TLS opt-out

Prefer top-level `ca` or `tls: { ca: trustedPem }` for private certificates.
`tls: { rejectUnauthorized: false }` disables certificate and hostname verification
for one owned client, allowing impersonation and credential interception. Use only
in isolated disposable infrastructure. Never derive trust from an unverified peer.
CA plus disabled verification, duplicate CA settings and unknown TLS options are
rejected. Injected transports own trust and cannot accept these SDK TLS options.
No failed verified connection is retried insecurely. Storage uploads share this
policy; node-side URL downloads have their own remote trust semantics.

### Current advisory review (2026-11-29)

Registry and upstream release review still identify TypeDoc 0.28.20 as latest.
Its declared minimatch range is ^10.2.5, while the advisory fix starts at 11.0.1.
The previous incompatible matchOne override remains excluded. Full audit continues
to report three moderate development-only findings; production runtime has no
mandatory dependencies. No forced downgrade, audit exception or security-gate
reduction was introduced. Keep documentation inputs trusted until an upstream
compatible fix or separately verified replacement is available.

The first patched minimatch 11.0.1 declarations were also inspected during this
cycle: they omit the matchOne API required by the current TypeDoc adapter. Thus
choosing the earliest patched 11.x release does not restore compatibility. No
unsafe override is retained. Audit findings remain visible and development-only.

Automatic JSON and Node.js inspection of clients and Fleet registries now expose
only lifecycle/identity summaries. They do not traverse retained authentication,
transport internals or registered client objects. Explicit API configuration/output
snapshots remain sensitive application-owned data; the SDK does not log them.

### Feature-freeze audit evidence

Independent clean installs/audits on Node 24.13.0 and 26.13.1 retain the same
three moderate development findings and zero production findings:

| Installed package              | Dependency path / scope                       | Available-fix boundary                                                                           |
| ------------------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| minimatch 10.2.6               | typedoc → minimatch; documentation globs only | GHSA-g3hv-75wg-m249 fixed in 11.0.1+, whose removed matchOne API breaks this TypeDoc adapter     |
| typedoc 0.28.20                | direct development tool                       | Latest registry version still declares minimatch ^10.2.5; no compatible patched release observed |
| typedoc-plugin-markdown 4.14.1 | direct development tool → typedoc             | Inherits the finding through TypeDoc, not an independent runtime vulnerability                   |

The audit's suggested legacy TypeDoc/plugin downgrades are breaking tool changes,
not compatible upgrades for the existing compiler/reference pipeline. The tested
11.0.9 override failed documentation generation; the earliest patched 11.0.1 API
has the same missing method. No forced update, lockfile exception or audit gate
suppression is retained. Published SDK consumers receive no mandatory dependencies;
the exposure is restricted to development/documentation processing. Continue to
use trusted documentation inputs and revisit upstream releases before publication.
