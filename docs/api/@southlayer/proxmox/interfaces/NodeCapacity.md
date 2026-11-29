# Interface: NodeCapacity

Defined in: [src/resources/placement/types.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L18)

Resource observation independent of PVE transport, ready for future cluster-qualified providers.

## Properties

### allocatedCpus?

> `optional` **allocatedCpus?**: `number`

Defined in: [src/resources/placement/types.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L29)

Sum of visible configured guest vCPUs.

***

### allocatedMemoryBytes?

> `optional` **allocatedMemoryBytes?**: `number`

Defined in: [src/resources/placement/types.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L34)

Sum of visible configured guest memory bytes.

***

### cluster

> **cluster**: `string`

Defined in: [src/resources/placement/types.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L19)

Application-qualified cluster identity.

***

### cpuModels?

> `optional` **cpuModels?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L39)

Native or externally verified CPU compatibility labels.

***

### cpuUsage?

> `optional` **cpuUsage?**: `number`

Defined in: [src/resources/placement/types.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L31)

Observed host CPU ratio, not allocatable capacity.

***

### guests?

> `optional` **guests?**: `number`

Defined in: [src/resources/placement/types.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L38)

Guest count for spread ranking.

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L47)

Verified passthrough/resource mapping identifiers.

***

### hostMemoryUsedBytes?

> `optional` **hostMemoryUsedBytes?**: `number`

Defined in: [src/resources/placement/types.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L36)

Observed host memory consumption, not guest application usage.

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L41)

Application-defined labels, never an authorization mechanism.

***

### logicalCpus?

> `optional` **logicalCpus?**: `number`

Defined in: [src/resources/placement/types.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L27)

Logical CPU count used for vCPU admission.

***

### maintenance?

> `optional` **maintenance?**: `boolean`

Defined in: [src/resources/placement/types.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L23)

Explicit native maintenance observation.

***

### memoryBytes?

> `optional` **memoryBytes?**: `number`

Defined in: [src/resources/placement/types.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L33)

Physical host bytes.

***

### networks?

> `optional` **networks?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L43)

Verified network/bridge/VNet IDs on this node.

***

### node

> **node**: `string`

Defined in: [src/resources/placement/types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L20)

Native node name.

***

### online?

> `optional` **online?**: `boolean`

Defined in: [src/resources/placement/types.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L22)

Native availability.

***

### physicalCores?

> `optional` **physicalCores?**: `number`

Defined in: [src/resources/placement/types.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L25)

Physical cores, distinct from logical processors.

***

### storage

> **storage**: readonly [`StorageCapacity`](StorageCapacity.md)[]

Defined in: [src/resources/placement/types.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L49)

Node-local storage visibility.

***

### templates?

> `optional` **templates?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L45)

Verified template volume identifiers available on this node.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/placement/types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L21)

Observation wall-clock Unix milliseconds.

***

### warnings?

> `optional` **warnings?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L50)

Safe collection warnings, no raw errors/credentials.
