# Explicit declarative configuration

`vm.config.diff(builder.build())` compares only managed desired fields against the
native desired configuration. Omitted fields remain unmanaged. Documented native
numeric/boolean scalar equivalents compare equal; unverified compound strings
remain exact comparisons. Existing active and pending reads remain available.

`const plan = await vm.config.plan(desired)` reads configuration once and requires
a native digest. `await vm.config.apply(plan)` verifies client/resource identity,
reads the latest digest and submits one native protected write. Stale plans fail
before mutation; the native digest closes the remaining read/write race. A plan
cannot be submitted twice, including after ambiguous outcomes. Reconcile state
and explicitly make a fresh plan after an interruption.

LXC exposes the same methods through its native configuration resource, preserving
synchronous PUT semantics. QEMU returns the existing task/null response and does
not infer completion or restart the guest. No rollback, resource deletion or
automatic replay occurs. Restart requirements remain unknown where runtime/native
capability evidence is unavailable. Storage/network changes are configuration
operations, not automatic capacity allocation or migrations.

Pure `diffConfiguration(observed, desired, remove)` supports explicit field
removal evidence and rejects disk/rootfs/mount removal. Plan JSON omits sensitive
values; explicit `plan.changes()` and `plan.configuration()` return sensitive
caller-owned snapshots and must not be logged indiscriminately.

## Views, normalization and explicit outcome reports

`config.diff(desired,{view:"active"|"desired"|"pending",remove:["description"]})`
and plan() support explicit comparison views and removals. Pending projections use
verified native delete codes 1/2 and compare digests across reads to reject concurrent
changes. Omitted properties remain unmanaged. Known unordered native compound fields
are compared by property names, including verified CPU/default-volume keys and disk
size-unit equivalence; meaningful boot order and unknown/escaped compound forms
remain exact. Values are never rewritten during submission merely to normalize them.

Change records classify metadata/hardware/network/storage and disclose native
limitations and potential disruption. Native QEMU disk `size` properties are
informational; actual growth uses the explicit disk resize API or provisioning disk
stages. Planning never claims an ineffective metadata update resized a volume.
Hotplug/restart requirements remain unknown/conditional without actual capability
proof; no implicit restart or destructive disk removal is introduced.

`applyDetailed(plan)` preserves legacy apply() behavior while returning safe
not-submitted/acknowledged/submitted/failed/unknown outcomes and one native batch's
managed field names. It never fabricates per-field atomic results. Native task/null
results retain their existing semantics; acknowledgement is not convergence.
`reconcile(plan)` explicitly re-observes managed drift after completion or ambiguous
failure without repeating writes or deleting resources. Detailed errors contain safe
codes only. Applications remain responsible for acting on reconciliation evidence.
