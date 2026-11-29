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
