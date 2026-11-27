# Interface: CephStatus

Defined in: [src/resources/ceph/types.ts:55](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L55)

Cluster-wide status returned through a particular requesting node.

## Properties

### activeManager?

> `optional` **activeManager?**: `string`

Defined in: [src/resources/ceph/types.ts:65](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L65)

Native active MGR name, not a local daemon availability guarantee.

***

### capacity?

> `optional` **capacity?**: [`CephCapacity`](CephCapacity.md)

Defined in: [src/resources/ceph/types.ts:67](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L67)

Source-reported cluster capacity.

***

### checks?

> `optional` **checks?**: `Readonly`\<`Record`\<`string`, [`CephHealthCheck`](CephHealthCheck.md)\>\>

Defined in: [src/resources/ceph/types.ts:61](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L61)

Native health checks keyed by their identifiers.

***

### fsid?

> `optional` **fsid?**: `string`

Defined in: [src/resources/ceph/types.ts:57](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L57)

Cluster FSID, absent if native data omits it.

***

### health?

> `optional` **health?**: `string`

Defined in: [src/resources/ceph/types.ts:59](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L59)

Native HEALTH_OK/HEALTH_WARN/HEALTH_ERR or future status. Missing never becomes HEALTH_OK.

***

### metrics?

> `optional` **metrics?**: [`CephMetrics`](CephMetrics.md)

Defined in: [src/resources/ceph/types.ts:71](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L71)

Native rates and recovery counters, absent when unreported.

***

### node

> **node**: `string`

Defined in: [src/resources/ceph/types.ts:56](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L56)

Requesting node, distinct from the distributed Ceph identity.

***

### osds?

> `optional` **osds?**: [`CephOSDCounts`](CephOSDCounts.md)

Defined in: [src/resources/ceph/types.ts:68](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L68)

Native OSD counts.

***

### placementGroups?

> `optional` **placementGroups?**: [`CephPlacementGroups`](CephPlacementGroups.md)

Defined in: [src/resources/ceph/types.ts:69](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L69)

Placement-group and pool observations.

***

### quorum?

> `optional` **quorum?**: readonly `string`[]

Defined in: [src/resources/ceph/types.ts:63](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L63)

Native monitor quorum names, when available.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/types.ts:73](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L73)

Complete native evidence, including manager/monitor maps and restart annotations.
