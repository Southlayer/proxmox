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
