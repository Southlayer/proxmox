# Interface: PlacementRequest

Defined in: [src/resources/placement/types.ts:105](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L105)

Read-only placement request; memory is MiB and storage requires explicit units.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Extended by

- [`FleetPlacementRequest`](FleetPlacementRequest.md)
- [`SimulationRequest`](../placement/interfaces/SimulationRequest.md)

## Properties

### affinity?

> `optional` **affinity?**: readonly `object`[]

Defined in: [src/resources/placement/types.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L128)

Qualified resources required on the same node; all must match.

***

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L118)

Request allowlist intersects policy allowlist.

***

### antiAffinity?

> `optional` **antiAffinity?**: readonly `object`[]

Defined in: [src/resources/placement/types.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L132)

Qualified resources prohibited on this node.

***

### cores

> **cores**: `number`

Defined in: [src/resources/placement/types.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L108)

Requested virtual CPUs, positive integer.

***

### cpuModel?

> `optional` **cpuModel?**: `string`

Defined in: [src/resources/placement/types.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L115)

Required CPU compatibility evidence.

***

### eligibility?

> `optional` **eligibility?**: (`node`) => `boolean`

Defined in: [src/resources/placement/types.ts:136](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L136)

Explicit application hard constraint, evaluated on a defensive observation.

#### Parameters

##### node

[`NodeCapacity`](NodeCapacity.md)

#### Returns

`boolean`

***

### excludedNodes?

> `optional` **excludedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:119](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L119)

Request exclusions add to policy exclusions.

***

### guestType?

> `optional` **guestType?**: `"qemu"` \| `"lxc"`

Defined in: [src/resources/placement/types.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L106)

Target native guest storage capability; default qemu.

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L116)

Required hardware mapping/device labels.

***

### includeRejected?

> `optional` **includeRejected?**: `boolean`

Defined in: [src/resources/placement/types.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L121)

Include ineligible candidates with explanations; default false.

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L117)

Required application labels.

***

### memory

> **memory**: `number`

Defined in: [src/resources/placement/types.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L109)

Requested memory in MiB, positive integer.

***

### network?

> `optional` **network?**: `string`

Defined in: [src/resources/placement/types.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L113)

Required network/VNet.

***

### preferences?

> `optional` **preferences?**: `object`

Defined in: [src/resources/placement/types.ts:139](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L139)

Soft preferences never relax hard constraints.

#### clusters?

> `optional` **clusters?**: readonly `string`[]

Preferred cluster identities.

#### regions?

> `optional` **regions?**: readonly `string`[]

Preferred application regions, ranked in caller order.

#### storage?

> `optional` **storage?**: readonly `string`[]

Preferred native storage IDs.

#### weight?

> `optional` **weight?**: `number`

Nonnegative preference weight; default 1.

***

### reservations?

> `optional` **reservations?**: readonly [`PlacementReservation`](PlacementReservation.md)[]

Defined in: [src/resources/placement/types.ts:122](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L122)

Explicit caller-owned reservation snapshot.

***

### score?

> `optional` **score?**: (`candidate`) => `number`

Defined in: [src/resources/placement/types.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L145)

Application scorer over a defensive candidate snapshot; cannot override eligibility.

#### Parameters

##### candidate

[`PlacementCandidate`](PlacementCandidate.md)

#### Returns

`number`

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### storage

> **storage**: `` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

Defined in: [src/resources/placement/types.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L110)

Requested disk capacity with explicit units.

***

### storageBackend?

> `optional` **storageBackend?**: `string`

Defined in: [src/resources/placement/types.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L111)

Required native backend type.

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L112)

Required storage ID.

***

### strategy?

> `optional` **strategy?**: [`PlacementStrategy`](../type-aliases/PlacementStrategy.md)

Defined in: [src/resources/placement/types.ts:120](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L120)

Ranking strategy; default least-utilized.

***

### template?

> `optional` **template?**: `string`

Defined in: [src/resources/placement/types.ts:114](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L114)

Required template volume.

***

### weights?

> `optional` **weights?**: `object`

Defined in: [src/resources/placement/types.ts:123](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L123)

Nonnegative score weights for weighted ranking.

#### cpu?

> `optional` **cpu?**: `number`

CPU contribution.

#### memory?

> `optional` **memory?**: `number`

Memory contribution.

#### storage?

> `optional` **storage?**: `number`

Storage contribution.
