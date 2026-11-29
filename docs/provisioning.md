# Explicit provisioning workflows

`new VMProvisioningBuilder().template(9000).vmid(105).configure(config).start(true).build()`
creates a local snapshot. `node.qemu.provision(plan)` returns a demand-driven execution;
`await execution.wait({signal})` explicitly begins preflight, clone, configuration
and optionally startup. Dependent stages wait for native task completion. Template
and node-local target occupancy are checked; native cluster VMID enforcement still
resolves concurrent/cross-node races. These reads do not reserve capacity.

LXC accepts `{vmid,config,create:{ostemplate,storage,pool},start}` through
`node.lxc.provision(plan)`, preserving native template/rootfs/unprivileged/features
configuration and avoiding QEMU Guest Agent/Cloud-Init assumptions.

`execution.snapshot()` returns bounded stage identifiers, timestamps, safe failure
codes and unknown-outcome evidence for caller-owned checkpoints. Writes are never
replayed, partially created resources never deleted, and startup requires explicit
true. Repeated wait calls share the same attempt. After interruption, reconcile
native identity/state and explicitly construct a new reviewed sequence; a local
checkpoint alone never proves remote completion.

`ProvisioningExecution` also supports application-supplied sequential stages,
including explicit guest commands and readiness checks through existing Guest Agent
resources. Callbacks must honor the supplied AbortSignal. Local cancellation does
not terminate remote guest processes. No recipe registry, remote script downloads,
scheduler or persistence service is introduced. Returned stage state omits command
output and credentials; applications control explicit guest output retrieval.

## Full native stages and explicit reconciliation

VM plans support absolute disk growth, typed native Cloud-Init/SSH/IPv4/IPv6,
explicit vacant drive allocation, explicit firewall rules, clone copy/storage/pool
options and separately authorized Guest Agent readiness. Readiness requires explicit
startup. Native rule creation prepends, so reverse submissions retain requested final
rule order. No firewall system or guest filesystem is activated/modified implicitly.
LXC plans choose native template creation or source-container cloning, followed by
native configuration and explicit startup. The LXC builder composes existing rootfs,
mount, networking, CPU/RAM/swap, feature and unprivileged serializers.

`execution.preflight()` runs only leading read-only stages. VMID availability is
checked cluster-wide through the verified native allocator; this is not a reservation.
Disk shrink/unknown source sizes fail before cloning. Native writes remain authoritative
for races. `checkpoint()` includes a stable run/resource identity, bounded stages,
safe task references and numeric progress; desired payloads and guest output are
not automatically persisted. Applications must retain their plan separately.

`execution.continue(checkpoint, {verifyIdentity, reconcile})` constructs an inert new
attempt. On wait(), it verifies actual resource identity and reconciles **every**
stage before any submission, even previously completed stages. Decisions are
`completed`, `not-submitted` or `blocked`; ambiguity remains blocked. Completed work
is never silently replayed, and no failed infrastructure is automatically deleted.
Applications rebuilding workflows across process restarts provide the retained
executionId/identity and independently verify relevant native state. A checkpoint
is evidence, not authorization or proof of completion. Local cancellation does not
terminate remote tasks or guest processes. Saved task references support explicit
native status reconciliation through the existing task resource.

`provisionGuestSoftware(vm, recipe, {onResult})` uses caller-supplied literal guest
commands with native OS-ID/version checks. No scripts are downloaded or installed
by a catalog. Per-command deadlines include submission. Nonzero/unknown exit codes
fail the stage, and completed PID state is released locally after explicit output
handling. Checkpoints retain only PID/exit metadata, never argv/stdout/stderr.
Cancellation does not terminate the remote guest process; known PID evidence is
retained for reconciliation when native execution reports it. Application callbacks
own any sensitive output they explicitly request.
