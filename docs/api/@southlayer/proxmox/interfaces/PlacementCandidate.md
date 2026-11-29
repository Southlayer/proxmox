# Interface: PlacementCandidate

Defined in: [src/resources/placement/types.ts:141](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L141)

Explainable candidate; all capacity is a staleable observation, not a reservation.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/placement/types.ts:142](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L142)

Qualified cluster identity.

***

### contributions

> **contributions**: `Readonly`\<`Record`\<`string`, `number`\>\>

Defined in: [src/resources/placement/types.ts:163](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L163)

Individual score contributions.

***

### effective

> **effective**: `object`

Defined in: [src/resources/placement/types.ts:152](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L152)

Remaining capacity before the requested allocation.

#### cpu

> **cpu**: `number`

vCPUs.

#### memoryBytes

> **memoryBytes**: `number`

Bytes.

#### storageBytes

> **storageBytes**: `number`

Bytes.

***

### eligible

> **eligible**: `boolean`

Defined in: [src/resources/placement/types.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L145)

Hard eligibility result.

***

### missing

> **missing**: `string`[]

Defined in: [src/resources/placement/types.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L147)

Missing evidence identifiers.

***

### node

> **node**: `string`

Defined in: [src/resources/placement/types.ts:143](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L143)

Native node.

***

### observed

> **observed**: [`NodeCapacity`](NodeCapacity.md)

Defined in: [src/resources/placement/types.ts:151](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L151)

Defensive original observation.

***

### rejections

> **rejections**: [`PlacementRejection`](../type-aliases/PlacementRejection.md)[]

Defined in: [src/resources/placement/types.ts:146](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L146)

Structured hard-constraint failures.

***

### requested

> **requested**: `object`

Defined in: [src/resources/placement/types.ts:157](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L157)

Requested capacity, normalized to bytes.

#### cpu

> **cpu**: `number`

vCPUs.

#### memoryBytes

> **memoryBytes**: `number`

Bytes.

#### storageBytes

> **storageBytes**: `number`

Bytes.

***

### score

> **score**: `number`

Defined in: [src/resources/placement/types.ts:162](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L162)

Soft ranking score; greater ranks first.

***

### storage?

> `optional` **storage?**: [`StorageCapacity`](StorageCapacity.md)

Defined in: [src/resources/placement/types.ts:149](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L149)

Compatible selected storage, when available.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/placement/types.ts:144](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L144)

Observation Unix milliseconds.

***

### warnings

> **warnings**: `string`[]

Defined in: [src/resources/placement/types.ts:148](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L148)

Safe collection/ranking warnings.
