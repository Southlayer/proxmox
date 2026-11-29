# Interface: CapacityTotals

Defined in: [src/resources/capacity/index.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L4)

Explicitly partial capacity totals; undefined means at least one required observation is missing.

## Properties

### allocatedCpus

> **allocatedCpus**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L9)

Visible allocated virtual CPUs.

***

### allocatedMemoryBytes

> **allocatedMemoryBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L11)

Configured visible guest memory bytes.

***

### availableStorageBytes

> **availableStorageBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L19)

Conservative minimum across shared storage views, never summed repeatedly.

***

### cpuUsage

> **cpuUsage**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L15)

Logical-CPU-weighted observed ratio; no blind percentage averaging.

***

### hostMemoryUsedBytes

> **hostMemoryUsedBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L13)

Observed host memory bytes, distinct from guest usage.

***

### logicalCpus

> **logicalCpus**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L6)

Logical CPU count.

***

### memoryBytes

> **memoryBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L10)

Physical host memory bytes.

***

### newestTimestamp

> **newestTimestamp**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L23)

Newest component observation in Unix milliseconds.

***

### nodes

> **nodes**: `number`

Defined in: [src/resources/capacity/index.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L5)

Number of observed nodes, not guaranteed total infrastructure size.

***

### oldestTimestamp

> **oldestTimestamp**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L21)

Oldest component observation in Unix milliseconds.

***

### physicalCores

> **physicalCores**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L7)

Physical cores where known on every observed node.

***

### storageBytes

> **storageBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L17)

Shared storage deduplicated by cluster/storage ID, local by cluster/node/storage ID.

***

### warnings

> **warnings**: readonly `string`[]

Defined in: [src/resources/capacity/index.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L25)

Native/provider warnings retained; totals are not guaranteed allocatable capacity.
