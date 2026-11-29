# Interface: FleetPlacementRequest

Defined in: [src/resources/fleet/placement.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L12)

Fleet selectors supplement existing node eligibility; registry restrictions always win.

## Extends

- [`PlacementRequest`](PlacementRequest.md)

## Properties

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L112)

Request allowlist intersects policy allowlist.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`allowedNodes`](PlacementRequest.md#allowednodes)

***

### clusterLabels?

> `optional` **clusterLabels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/fleet/placement.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L14)

Required cluster labels.

***

### cores

> **cores**: `number`

Defined in: [src/resources/placement/types.ts:102](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L102)

Requested virtual CPUs, positive integer.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`cores`](PlacementRequest.md#cores)

***

### cpuModel?

> `optional` **cpuModel?**: `string`

Defined in: [src/resources/placement/types.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L109)

Required CPU compatibility evidence.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`cpuModel`](PlacementRequest.md#cpumodel)

***

### exclude?

> `optional` **exclude?**: `object`

Defined in: [src/resources/fleet/placement.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L17)

Explicit cluster and cluster-qualified node exclusions.

#### clusters?

> `optional` **clusters?**: readonly `string`[]

Excluded registration IDs.

#### nodes?

> `optional` **nodes?**: readonly `object`[]

Excluded node identities.

***

### excludedNodes?

> `optional` **excludedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L113)

Request exclusions add to policy exclusions.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`excludedNodes`](PlacementRequest.md#excludednodes)

***

### guestType?

> `optional` **guestType?**: `"qemu"` \| `"lxc"`

Defined in: [src/resources/placement/types.ts:100](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L100)

Target native guest storage capability; default qemu.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`guestType`](PlacementRequest.md#guesttype)

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L110)

Required hardware mapping/device labels.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`hardware`](PlacementRequest.md#hardware)

***

### includeRejected?

> `optional` **includeRejected?**: `boolean`

Defined in: [src/resources/placement/types.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L115)

Include ineligible candidates with explanations; default false.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`includeRejected`](PlacementRequest.md#includerejected)

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L111)

Required application labels.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`labels`](PlacementRequest.md#labels)

***

### memory

> **memory**: `number`

Defined in: [src/resources/placement/types.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L103)

Requested memory in MiB, positive integer.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`memory`](PlacementRequest.md#memory)

***

### network?

> `optional` **network?**: `string`

Defined in: [src/resources/placement/types.ts:107](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L107)

Required network/VNet.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`network`](PlacementRequest.md#network)

***

### region?

> `optional` **region?**: `string`

Defined in: [src/resources/fleet/placement.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L13)

Required exact region.

***

### reservations?

> `optional` **reservations?**: readonly [`PlacementReservation`](PlacementReservation.md)[]

Defined in: [src/resources/placement/types.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L116)

Explicit caller-owned reservation snapshot.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`reservations`](PlacementRequest.md#reservations)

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

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`score`](PlacementRequest.md#score)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`signal`](PlacementRequest.md#signal)

***

### storage

> **storage**: `` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

Defined in: [src/resources/placement/types.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L104)

Requested disk capacity with explicit units.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`storage`](PlacementRequest.md#storage)

***

### storageBackend?

> `optional` **storageBackend?**: `string`

Defined in: [src/resources/placement/types.ts:105](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L105)

Required native backend type.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`storageBackend`](PlacementRequest.md#storagebackend)

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L106)

Required storage ID.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`storageId`](PlacementRequest.md#storageid)

***

### strategy?

> `optional` **strategy?**: [`PlacementStrategy`](../type-aliases/PlacementStrategy.md)

Defined in: [src/resources/placement/types.ts:114](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L114)

Ranking strategy; default least-utilized.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`strategy`](PlacementRequest.md#strategy)

***

### strict?

> `optional` **strict?**: `boolean`

Defined in: [src/resources/fleet/placement.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L24)

Strict observation policy; default partial with diagnostics available through capacity().

***

### template?

> `optional` **template?**: `string`

Defined in: [src/resources/placement/types.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L108)

Required template volume.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`template`](PlacementRequest.md#template)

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

[`PlacementRequest`](PlacementRequest.md).[`weights`](PlacementRequest.md#weights)
