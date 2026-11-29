# Interface: SimulationRequest

Defined in: [src/resources/placement/simulation.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L12)

Caller-defined batch identity plus ordinary hard requirements.

## Extends

- [`PlacementRequest`](../../interfaces/PlacementRequest.md)

## Properties

### affinity?

> `optional` **affinity?**: readonly `object`[]

Defined in: [src/resources/placement/types.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L128)

Qualified resources required on the same node; all must match.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`affinity`](../../interfaces/PlacementRequest.md#affinity)

***

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L118)

Request allowlist intersects policy allowlist.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`allowedNodes`](../../interfaces/PlacementRequest.md#allowednodes)

***

### antiAffinity?

> `optional` **antiAffinity?**: readonly `object`[]

Defined in: [src/resources/placement/types.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L132)

Qualified resources prohibited on this node.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`antiAffinity`](../../interfaces/PlacementRequest.md#antiaffinity)

***

### cores

> **cores**: `number`

Defined in: [src/resources/placement/types.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L108)

Requested virtual CPUs, positive integer.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`cores`](../../interfaces/PlacementRequest.md#cores)

***

### cpuModel?

> `optional` **cpuModel?**: `string`

Defined in: [src/resources/placement/types.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L115)

Required CPU compatibility evidence.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`cpuModel`](../../interfaces/PlacementRequest.md#cpumodel)

***

### eligibility?

> `optional` **eligibility?**: (`node`) => `boolean`

Defined in: [src/resources/placement/types.ts:136](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L136)

Explicit application hard constraint, evaluated on a defensive observation.

#### Parameters

##### node

[`NodeCapacity`](../../interfaces/NodeCapacity.md)

#### Returns

`boolean`

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`eligibility`](../../interfaces/PlacementRequest.md#eligibility)

***

### excludedNodes?

> `optional` **excludedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:119](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L119)

Request exclusions add to policy exclusions.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`excludedNodes`](../../interfaces/PlacementRequest.md#excludednodes)

***

### guestType?

> `optional` **guestType?**: `"qemu"` \| `"lxc"`

Defined in: [src/resources/placement/types.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L106)

Target native guest storage capability; default qemu.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`guestType`](../../interfaces/PlacementRequest.md#guesttype)

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L116)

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

Defined in: [src/resources/placement/types.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L121)

Include ineligible candidates with explanations; default false.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`includeRejected`](../../interfaces/PlacementRequest.md#includerejected)

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L117)

Required application labels.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`labels`](../../interfaces/PlacementRequest.md#labels)

***

### memory

> **memory**: `number`

Defined in: [src/resources/placement/types.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L109)

Requested memory in MiB, positive integer.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`memory`](../../interfaces/PlacementRequest.md#memory)

***

### network?

> `optional` **network?**: `string`

Defined in: [src/resources/placement/types.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L113)

Required network/VNet.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`network`](../../interfaces/PlacementRequest.md#network)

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

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`preferences`](../../interfaces/PlacementRequest.md#preferences)

***

### reservations?

> `optional` **reservations?**: readonly [`PlacementReservation`](../../interfaces/PlacementReservation.md)[]

Defined in: [src/resources/placement/types.ts:122](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L122)

Explicit caller-owned reservation snapshot.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`reservations`](../../interfaces/PlacementRequest.md#reservations)

***

### score?

> `optional` **score?**: (`candidate`) => `number`

Defined in: [src/resources/placement/types.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L145)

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

Defined in: [src/resources/placement/types.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L110)

Requested disk capacity with explicit units.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`storage`](../../interfaces/PlacementRequest.md#storage)

***

### storageBackend?

> `optional` **storageBackend?**: `string`

Defined in: [src/resources/placement/types.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L111)

Required native backend type.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`storageBackend`](../../interfaces/PlacementRequest.md#storagebackend)

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L112)

Required storage ID.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`storageId`](../../interfaces/PlacementRequest.md#storageid)

***

### strategy?

> `optional` **strategy?**: [`PlacementStrategy`](../../type-aliases/PlacementStrategy.md)

Defined in: [src/resources/placement/types.ts:120](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L120)

Ranking strategy; default least-utilized.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`strategy`](../../interfaces/PlacementRequest.md#strategy)

***

### template?

> `optional` **template?**: `string`

Defined in: [src/resources/placement/types.ts:114](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L114)

Required template volume.

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`template`](../../interfaces/PlacementRequest.md#template)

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

#### Inherited from

[`PlacementRequest`](../../interfaces/PlacementRequest.md).[`weights`](../../interfaces/PlacementRequest.md#weights)
