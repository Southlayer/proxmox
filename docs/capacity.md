# Capacity observations

`fleet.capacity(options)` returns qualified cluster results, node snapshots and
conservative totals. Administrative observations include placement-excluded nodes.
`summarizeCapacity(snapshot)` is a pure reusable aggregate. CPU is weighted by
logical processors, not a simple average. Missing components keep totals undefined.
Shared storage deduplicates cluster/storage identity, using the lowest view rather
than summing each node. Separate clusters never collide. Component timestamps
remain available: totals may combine different observation times. Allocated,
physical and host-used memory remain different; accurate guest usage is not
inferred. These totals do not reserve capacity and do not establish completeness
beyond native ACL visibility. Provider errors remain explicit partial diagnostics.

When independent clusters intentionally expose the **same allocation namespace**,
a caller-verified provider may supply `storage.sharedIdentity`. Equal explicit
identities deduplicate visible capacity across cluster/storage aliases, choosing
the lower reported total/free values. The SDK never infers this identity from a
storage name, monitor address or pool name. Without verified identities, qualified
cluster-view totals remain separate and warn
`cross-cluster-shared-storage-identity-unverified`; they are not certified unique
physical Fleet capacity. Provider mappings are application-owned, must identify
allocation namespaces rather than merely the same storage product, and are not
authorization or reservations.
