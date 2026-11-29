# Interface: PlacementCandidate

Defined in: [src/resources/placement/types.ts:167](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L167)

Explainable candidate; all capacity is a staleable observation, not a reservation.

## Properties

### appliedReservations?

> `optional` **appliedReservations?**: readonly [`PlacementReservation`](PlacementReservation.md)[]

Defined in: [src/resources/placement/types.ts:188](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L188)

Effective caller reservations after observed-guest deduplication.

***

### cluster

> **cluster**: `string`

Defined in: [src/resources/placement/types.ts:168](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L168)

Qualified cluster identity.

***

### contributions

> **contributions**: `Readonly`\<`Record`\<`string`, `number`\>\>

Defined in: [src/resources/placement/types.ts:192](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L192)

Individual score contributions.

***

### effective

> **effective**: `object`

Defined in: [src/resources/placement/types.ts:178](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L178)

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

Defined in: [src/resources/placement/types.ts:171](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L171)

Hard eligibility result.

***

### missing

> **missing**: `string`[]

Defined in: [src/resources/placement/types.ts:173](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L173)

Missing evidence identifiers.

***

### node

> **node**: `string`

Defined in: [src/resources/placement/types.ts:169](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L169)

Native node.

***

### observationAgeMs?

> `optional` **observationAgeMs?**: `number`

Defined in: [src/resources/placement/types.ts:190](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L190)

Observation age milliseconds; undefined for invalid timestamps.

***

### observed

> **observed**: [`NodeCapacity`](NodeCapacity.md)

Defined in: [src/resources/placement/types.ts:177](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L177)

Defensive original observation.

***

### policy?

> `optional` **policy?**: [`PlacementPolicy`](PlacementPolicy.md)

Defined in: [src/resources/placement/types.ts:189](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L189)

Defensive effective admission policy.

***

### rejections

> **rejections**: [`PlacementRejection`](../type-aliases/PlacementRejection.md)[]

Defined in: [src/resources/placement/types.ts:172](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L172)

Structured hard-constraint failures.

***

### requested

> **requested**: `object`

Defined in: [src/resources/placement/types.ts:183](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L183)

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

Defined in: [src/resources/placement/types.ts:191](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L191)

Soft ranking score; greater ranks first.

***

### storage?

> `optional` **storage?**: [`StorageCapacity`](StorageCapacity.md)

Defined in: [src/resources/placement/types.ts:175](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L175)

Compatible selected storage, when available.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/placement/types.ts:170](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L170)

Observation Unix milliseconds.

***

### warnings

> **warnings**: `string`[]

Defined in: [src/resources/placement/types.ts:174](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L174)

Safe collection/ranking warnings.
