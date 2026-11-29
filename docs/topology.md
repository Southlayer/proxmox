# Observed infrastructure topology

`fleet.topology.get(options)` constructs cluster-qualified graphs from existing
native aggregate discovery. Unreachable clusters become explicit graph warnings.
The default collects native membership and node placement. Additional verified
disk/network/SDN/HA/backend relationships require an explicit include selection;
unobserved relationships are never guessed.

`resourceTopology(cluster, resources)` is a pure graph constructor.
`InfrastructureTopology(nodes, edges, warnings)` accepts additional verified
inventories, with explicit observed/inferred relationship provenance and timestamps.
`toJSON()` returns defensive exports; `filter()` constructs an induced subgraph.
`dependencies(id)` follows edges toward dependencies, and `impact(id)` traverses
reverse edges with cycle protection. Impact means potential observed maintenance
dependencies, not guaranteed outage prediction. Identity tuples avoid cluster/node/
VMID collisions. Graphs are ACL-filtered snapshots and do not guarantee completeness.

## Explicit detailed native inventories

`client.topology.get({include:["all"]})` and
`fleet.topology.get({include:["guests","storage","network","sdn","ha"]})`
collect verified native detail families explicitly. Default aggregate behavior stays
compatible. Details cover guest disks/NICs and hardware mapping references,
node-local/shared storage, host interfaces, SDN zones/VNets/subnets, HA registration,
pool membership, PCI/USB mappings, replication targets, Fabric node membership and
native Ceph OSD/host/pool observations. No native response payloads or guest secrets
are copied into graph attributes. A native config reference is marked
`referenceOnly:true` until an actual inventory establishes existence.

Per-node/per-guest reads use four bounded workers. Guest config reads default to
1000, configurable through maxGuestConfigs; truncation and every failed optional
family are explicit warnings. Strict mode rejects unavailable details. Registry
regions/Fleet membership are application observations, never invented geography.
Shared storage is not represented as depending on a single node merely because
that node can see it. Guest bridge instances stay node-qualified; VNet definition
impact can reach their guests without conflating bridge instances across nodes.
Ceph-host name matching is explicitly inferred, and no CRUSH pool-to-OSD dependency
is guessed without placement evidence.

Qualified `impact({type:"node",cluster:"fra",id:"pve01"})`, dependencies(),
relationships() and impactAnalysis() retain edge provenance. filterEdges() can
exclude inferred relationships. Impact is a potential maintenance dependency
observation, never a guarantee of an outage. Partial graphs remain partial.

Detailed routing/storage discovery additionally links route-map calls and prefix
matches, Fabric route filters and native VRF zones. RBD/CephFS references use
storage-qualified backend vertices distinct from node-local Ceph observations;
equal pool names do not establish a shared external cluster. Raw storage settings
are never copied into the graph. See [native catalog/routing contracts](catalog-routing.md).
