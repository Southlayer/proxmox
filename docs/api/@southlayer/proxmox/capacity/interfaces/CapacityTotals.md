# Interface: CapacityTotals

Defined in: [src/resources/capacity/index.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L5)

Explicitly partial capacity totals; undefined means at least one required observation is missing.

## Properties

### allocatedCpus

> **allocatedCpus**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L10)

Visible allocated virtual CPUs.

***

### allocatedMemoryBytes

> **allocatedMemoryBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L12)

Configured visible guest memory bytes.

***

### availableStorageBytes

> **availableStorageBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L20)

Conservative minimum across shared storage views, never summed repeatedly.

***

### cpuUsage

> **cpuUsage**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L16)

Logical-CPU-weighted observed ratio; no blind percentage averaging.

***

### hostMemoryUsedBytes

> **hostMemoryUsedBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L14)

Observed host memory bytes, distinct from guest usage.

***

### logicalCpus

> **logicalCpus**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L7)

Logical CPU count.

***

### memoryBytes

> **memoryBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L11)

Physical host memory bytes.

***

### newestTimestamp

> **newestTimestamp**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L24)

Newest component observation in Unix milliseconds.

***

### nodes

> **nodes**: `number`

Defined in: [src/resources/capacity/index.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L6)

Number of observed nodes, not guaranteed total infrastructure size.

***

### oldestTimestamp

> **oldestTimestamp**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L22)

Oldest component observation in Unix milliseconds.

***

### physicalCores

> **physicalCores**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L8)

Physical cores where known on every observed node.

***

### storageBytes

> **storageBytes**: `number` \| `undefined`

Defined in: [src/resources/capacity/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L18)

Visible bytes deduplicated by caller-verified global storage identity when supplied, otherwise native cluster/node/storage identity.

***

### warnings

> **warnings**: readonly `string`[]

Defined in: [src/resources/capacity/index.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/capacity/index.ts#L26)

Native/provider warnings retained; totals are not guaranteed allocatable capacity.
