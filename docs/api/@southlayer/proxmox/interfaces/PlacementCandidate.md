# Interface: PlacementCandidate

Defined in: src/resources/placement/types.ts:131

Explainable candidate; all capacity is a staleable observation, not a reservation.

## Properties

### cluster

> **cluster**: `string`

Defined in: src/resources/placement/types.ts:132

Qualified cluster identity.

***

### contributions

> **contributions**: `Readonly`\<`Record`\<`string`, `number`\>\>

Defined in: src/resources/placement/types.ts:153

Individual score contributions.

***

### effective

> **effective**: `object`

Defined in: src/resources/placement/types.ts:142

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

Defined in: src/resources/placement/types.ts:135

Hard eligibility result.

***

### missing

> **missing**: `string`[]

Defined in: src/resources/placement/types.ts:137

Missing evidence identifiers.

***

### node

> **node**: `string`

Defined in: src/resources/placement/types.ts:133

Native node.

***

### observed

> **observed**: [`NodeCapacity`](NodeCapacity.md)

Defined in: src/resources/placement/types.ts:141

Defensive original observation.

***

### rejections

> **rejections**: [`PlacementRejection`](../type-aliases/PlacementRejection.md)[]

Defined in: src/resources/placement/types.ts:136

Structured hard-constraint failures.

***

### requested

> **requested**: `object`

Defined in: src/resources/placement/types.ts:147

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

Defined in: src/resources/placement/types.ts:152

Soft ranking score; greater ranks first.

***

### storage?

> `optional` **storage?**: [`StorageCapacity`](StorageCapacity.md)

Defined in: src/resources/placement/types.ts:139

Compatible selected storage, when available.

***

### timestamp

> **timestamp**: `number`

Defined in: src/resources/placement/types.ts:134

Observation Unix milliseconds.

***

### warnings

> **warnings**: `string`[]

Defined in: src/resources/placement/types.ts:138

Safe collection/ranking warnings.
