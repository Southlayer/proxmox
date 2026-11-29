# Observed infrastructure topology

`fleet.topology.get(options)` constructs cluster-qualified graphs from existing
native aggregate discovery. Unreachable clusters become explicit graph warnings.
Only native resource membership and current node-placement edges are constructed;
missing disk/network/SDN/HA/backend relationships are not guessed.

`resourceTopology(cluster, resources)` is a pure graph constructor.
`InfrastructureTopology(nodes, edges, warnings)` accepts additional verified
inventories, with explicit observed/inferred relationship provenance and timestamps.
`toJSON()` returns defensive exports; `filter()` constructs an induced subgraph.
`dependencies(id)` follows edges toward dependencies, and `impact(id)` traverses
reverse edges with cycle protection. Impact means potential observed maintenance
dependencies, not guaranteed outage prediction. Identity tuples avoid cluster/node/
VMID collisions. Graphs are ACL-filtered snapshots and do not guarantee completeness.
