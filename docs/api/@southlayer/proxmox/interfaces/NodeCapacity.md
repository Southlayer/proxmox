# Interface: NodeCapacity

Defined in: [src/resources/placement/types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L20)

Resource observation independent of PVE transport, ready for future cluster-qualified providers.

## Properties

### allocatedCpus?

> `optional` **allocatedCpus?**: `number`

Defined in: [src/resources/placement/types.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L31)

Sum of visible configured guest vCPUs.

***

### allocatedMemoryBytes?

> `optional` **allocatedMemoryBytes?**: `number`

Defined in: [src/resources/placement/types.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L36)

Sum of visible configured guest memory bytes.

***

### cluster

> **cluster**: `string`

Defined in: [src/resources/placement/types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L21)

Application-qualified cluster identity.

***

### cpuModels?

> `optional` **cpuModels?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L41)

Native or externally verified CPU compatibility labels.

***

### cpuUsage?

> `optional` **cpuUsage?**: `number`

Defined in: [src/resources/placement/types.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L33)

Observed host CPU ratio, not allocatable capacity.

***

### guests?

> `optional` **guests?**: `number`

Defined in: [src/resources/placement/types.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L40)

Guest count for spread ranking.

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L49)

Verified passthrough/resource mapping identifiers.

***

### hostMemoryUsedBytes?

> `optional` **hostMemoryUsedBytes?**: `number`

Defined in: [src/resources/placement/types.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L38)

Observed host memory consumption, not guest application usage.

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L43)

Application-defined labels, never an authorization mechanism.

***

### logicalCpus?

> `optional` **logicalCpus?**: `number`

Defined in: [src/resources/placement/types.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L29)

Logical CPU count used for vCPU admission.

***

### maintenance?

> `optional` **maintenance?**: `boolean`

Defined in: [src/resources/placement/types.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L25)

Explicit native maintenance observation.

***

### memoryBytes?

> `optional` **memoryBytes?**: `number`

Defined in: [src/resources/placement/types.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L35)

Physical host bytes.

***

### networks?

> `optional` **networks?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L45)

Verified network/bridge/VNet IDs on this node.

***

### node

> **node**: `string`

Defined in: [src/resources/placement/types.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L22)

Native node name.

***

### online?

> `optional` **online?**: `boolean`

Defined in: [src/resources/placement/types.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L24)

Native availability.

***

### physicalCores?

> `optional` **physicalCores?**: `number`

Defined in: [src/resources/placement/types.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L27)

Physical cores, distinct from logical processors.

***

### storage

> **storage**: readonly [`StorageCapacity`](StorageCapacity.md)[]

Defined in: [src/resources/placement/types.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L51)

Node-local storage visibility.

***

### templates?

> `optional` **templates?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L47)

Verified template volume identifiers available on this node.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/placement/types.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L23)

Observation wall-clock Unix milliseconds.

***

### warnings?

> `optional` **warnings?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L52)

Safe collection warnings, no raw errors/credentials.
