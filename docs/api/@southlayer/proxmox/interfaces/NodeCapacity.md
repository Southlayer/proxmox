# Interface: NodeCapacity

Defined in: [src/resources/placement/types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L20)

Resource observation independent of PVE transport, ready for future cluster-qualified providers.

## Properties

### allocatedCpus?

> `optional` **allocatedCpus?**: `number`

Defined in: [src/resources/placement/types.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L34)

Sum of visible configured guest vCPUs.

***

### allocatedMemoryBytes?

> `optional` **allocatedMemoryBytes?**: `number`

Defined in: [src/resources/placement/types.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L39)

Sum of visible configured guest memory bytes.

***

### cluster

> **cluster**: `string`

Defined in: [src/resources/placement/types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L21)

Application-qualified cluster identity.

***

### cpuModels?

> `optional` **cpuModels?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L44)

Native or externally verified CPU compatibility labels.

***

### cpuUsage?

> `optional` **cpuUsage?**: `number`

Defined in: [src/resources/placement/types.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L36)

Observed host CPU ratio, not allocatable capacity.

***

### guestIds?

> `optional` **guestIds?**: readonly `number`[]

Defined in: [src/resources/placement/types.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L26)

Visible non-template guest identifiers for native resource affinity checks.

***

### guests?

> `optional` **guests?**: `number`

Defined in: [src/resources/placement/types.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L43)

Guest count for spread ranking.

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L52)

Verified passthrough/resource mapping identifiers.

***

### hostMemoryUsedBytes?

> `optional` **hostMemoryUsedBytes?**: `number`

Defined in: [src/resources/placement/types.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L41)

Observed host memory consumption, not guest application usage.

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L46)

Application-defined labels, never an authorization mechanism.

***

### logicalCpus?

> `optional` **logicalCpus?**: `number`

Defined in: [src/resources/placement/types.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L32)

Logical CPU count used for vCPU admission.

***

### maintenance?

> `optional` **maintenance?**: `boolean`

Defined in: [src/resources/placement/types.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L28)

Explicit native maintenance observation.

***

### memoryBytes?

> `optional` **memoryBytes?**: `number`

Defined in: [src/resources/placement/types.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L38)

Physical host bytes.

***

### networks?

> `optional` **networks?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L48)

Verified network/bridge/VNet IDs on this node.

***

### node

> **node**: `string`

Defined in: [src/resources/placement/types.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L22)

Native node name.

***

### online?

> `optional` **online?**: `boolean`

Defined in: [src/resources/placement/types.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L27)

Native availability.

***

### physicalCores?

> `optional` **physicalCores?**: `number`

Defined in: [src/resources/placement/types.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L30)

Physical cores, distinct from logical processors.

***

### placementExcluded?

> `optional` **placementExcluded?**: `boolean`

Defined in: [src/resources/placement/types.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L25)

Explicit registered placement exclusion, independent of administration.

***

### region?

> `optional` **region?**: `string`

Defined in: [src/resources/placement/types.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L24)

Optional application region supplied by Fleet metadata.

***

### storage

> **storage**: readonly [`StorageCapacity`](StorageCapacity.md)[]

Defined in: [src/resources/placement/types.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L54)

Node-local storage visibility.

***

### templates?

> `optional` **templates?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L50)

Verified template volume identifiers available on this node.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/placement/types.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L23)

Observation wall-clock Unix milliseconds.

***

### warnings?

> `optional` **warnings?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L55)

Safe collection warnings, no raw errors/credentials.
