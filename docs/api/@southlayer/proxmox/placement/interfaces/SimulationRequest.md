# Interface: SimulationRequest

Defined in: [src/resources/placement/simulation.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L12)

Caller-defined batch identity plus ordinary hard requirements.

## Extends

- [`PlacementRequest`](../../interfaces/PlacementRequest.md)

## Properties

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L112)

Request allowlist intersects policy allowlist.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`allowedNodes`](../../interfaces/PlacementRequest.md#allowednodes)

***

### cores

> **cores**: `number`

Defined in: [src/resources/placement/types.ts:102](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L102)

Requested virtual CPUs, positive integer.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`cores`](../../interfaces/PlacementRequest.md#cores)

***

### cpuModel?

> `optional` **cpuModel?**: `string`

Defined in: [src/resources/placement/types.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L109)

Required CPU compatibility evidence.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`cpuModel`](../../interfaces/PlacementRequest.md#cpumodel)

***

### excludedNodes?

> `optional` **excludedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L113)

Request exclusions add to policy exclusions.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`excludedNodes`](../../interfaces/PlacementRequest.md#excludednodes)

***

### guestType?

> `optional` **guestType?**: `"qemu"` \| `"lxc"`

Defined in: [src/resources/placement/types.ts:100](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L100)

Target native guest storage capability; default qemu.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`guestType`](../../interfaces/PlacementRequest.md#guesttype)

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L110)

Required hardware mapping/device labels.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`hardware`](../../interfaces/PlacementRequest.md#hardware)

***

### id

> **id**: `string`

Defined in: [src/resources/placement/simulation.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L13)

Unique application request ID; never a native VMID reservation.

***

### includeRejected?

> `optional` **includeRejected?**: `boolean`

Defined in: [src/resources/placement/types.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L115)

Include ineligible candidates with explanations; default false.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`includeRejected`](../../interfaces/PlacementRequest.md#includerejected)

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L111)

Required application labels.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`labels`](../../interfaces/PlacementRequest.md#labels)

***

### memory

> **memory**: `number`

Defined in: [src/resources/placement/types.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L103)

Requested memory in MiB, positive integer.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`memory`](../../interfaces/PlacementRequest.md#memory)

***

### network?

> `optional` **network?**: `string`

Defined in: [src/resources/placement/types.ts:107](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L107)

Required network/VNet.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`network`](../../interfaces/PlacementRequest.md#network)

***

### reservations?

> `optional` **reservations?**: readonly [`PlacementReservation`](../../interfaces/PlacementReservation.md)[]

Defined in: [src/resources/placement/types.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L116)

Explicit caller-owned reservation snapshot.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`reservations`](../../interfaces/PlacementRequest.md#reservations)

***

### score?

> `optional` **score?**: (`candidate`) => `number`

Defined in: [src/resources/placement/types.ts:122](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L122)

Application scorer over a defensive candidate snapshot; cannot override eligibility.

#### Parameters

##### candidate

[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)

#### Returns

`number`

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`score`](../../interfaces/PlacementRequest.md#score)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`signal`](../../interfaces/PlacementRequest.md#signal)

***

### storage

> **storage**: `` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

Defined in: [src/resources/placement/types.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L104)

Requested disk capacity with explicit units.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`storage`](../../interfaces/PlacementRequest.md#storage)

***

### storageBackend?

> `optional` **storageBackend?**: `string`

Defined in: [src/resources/placement/types.ts:105](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L105)

Required native backend type.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`storageBackend`](../../interfaces/PlacementRequest.md#storagebackend)

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L106)

Required storage ID.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`storageId`](../../interfaces/PlacementRequest.md#storageid)

***

### strategy?

> `optional` **strategy?**: [`PlacementStrategy`](../../type-aliases/PlacementStrategy.md)

Defined in: [src/resources/placement/types.ts:114](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L114)

Ranking strategy; default least-utilized.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`strategy`](../../interfaces/PlacementRequest.md#strategy)

***

### template?

> `optional` **template?**: `string`

Defined in: [src/resources/placement/types.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L108)

Required template volume.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`template`](../../interfaces/PlacementRequest.md#template)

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

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`weights`](../../interfaces/PlacementRequest.md#weights)
