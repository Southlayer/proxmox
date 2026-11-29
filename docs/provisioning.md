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
