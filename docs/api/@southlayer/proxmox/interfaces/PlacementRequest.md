# Interface: PlacementRequest

Defined in: [src/resources/placement/types.ts:99](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L99)

Read-only placement request; memory is MiB and storage requires explicit units.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Extended by

- [`FleetPlacementRequest`](FleetPlacementRequest.md)
- [`SimulationRequest`](../placement/interfaces/SimulationRequest.md)

## Properties

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L112)

Request allowlist intersects policy allowlist.

***

### cores

> **cores**: `number`

Defined in: [src/resources/placement/types.ts:102](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L102)

Requested virtual CPUs, positive integer.

***

### cpuModel?

> `optional` **cpuModel?**: `string`

Defined in: [src/resources/placement/types.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L109)

Required CPU compatibility evidence.

***

### excludedNodes?

> `optional` **excludedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L113)

Request exclusions add to policy exclusions.

***

### guestType?

> `optional` **guestType?**: `"qemu"` \| `"lxc"`

Defined in: [src/resources/placement/types.ts:100](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L100)

Target native guest storage capability; default qemu.

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L110)

Required hardware mapping/device labels.

***

### includeRejected?

> `optional` **includeRejected?**: `boolean`

Defined in: [src/resources/placement/types.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L115)

Include ineligible candidates with explanations; default false.

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L111)

Required application labels.

***

### memory

> **memory**: `number`

Defined in: [src/resources/placement/types.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L103)

Requested memory in MiB, positive integer.

***

### network?

> `optional` **network?**: `string`

Defined in: [src/resources/placement/types.ts:107](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L107)

Required network/VNet.

***

### reservations?

> `optional` **reservations?**: readonly [`PlacementReservation`](PlacementReservation.md)[]

Defined in: [src/resources/placement/types.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L116)

Explicit caller-owned reservation snapshot.

***

### score?

> `optional` **score?**: (`candidate`) => `number`

Defined in: [src/resources/placement/types.ts:122](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L122)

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

Defined in: [src/resources/placement/types.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L104)

Requested disk capacity with explicit units.

***

### storageBackend?

> `optional` **storageBackend?**: `string`

Defined in: [src/resources/placement/types.ts:105](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L105)

Required native backend type.

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L106)

Required storage ID.

***

### strategy?

> `optional` **strategy?**: [`PlacementStrategy`](../type-aliases/PlacementStrategy.md)

Defined in: [src/resources/placement/types.ts:114](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L114)

Ranking strategy; default least-utilized.

***

### template?

> `optional` **template?**: `string`

Defined in: [src/resources/placement/types.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L108)

Required template volume.

***

### weights?

> `optional` **weights?**: `object`

Defined in: [src/resources/placement/types.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L117)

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
