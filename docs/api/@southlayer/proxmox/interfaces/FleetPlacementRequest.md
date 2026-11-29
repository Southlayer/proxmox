# Interface: FleetPlacementRequest

Defined in: [src/resources/fleet/placement.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L15)

Fleet selectors supplement existing node eligibility; registry restrictions always win.

## Extends

- [`PlacementRequest`](PlacementRequest.md)

## Properties

### affinity?

> `optional` **affinity?**: readonly `object`[]

Defined in: [src/resources/placement/types.ts:130](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L130)

Qualified resources required on the same node; all must match.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`affinity`](PlacementRequest.md#affinity)

***

### allow?

> `optional` **allow?**: `object`

Defined in: [src/resources/fleet/placement.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L18)

Request allowlists intersect registered restrictions.

#### clusters?

> `optional` **clusters?**: readonly `string`[]

Permitted cluster identities.

#### nodes?

> `optional` **nodes?**: readonly `object`[]

Permitted cluster-qualified nodes.

***

### allowedNodes?

> `optional` **allowedNodes?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:120](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L120)

Request allowlist intersects policy allowlist.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`allowedNodes`](PlacementRequest.md#allowednodes)

***

### antiAffinity?

> `optional` **antiAffinity?**: readonly `object`[]

Defined in: [src/resources/placement/types.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L134)

Qualified resources prohibited on this node.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`antiAffinity`](PlacementRequest.md#antiaffinity)

***

### clusterLabels?

> `optional` **clusterLabels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/fleet/placement.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L25)

Required cluster labels.

***

### cores

> **cores**: `number`

Defined in: [src/resources/placement/types.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L110)

Requested virtual CPUs, positive integer.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`cores`](PlacementRequest.md#cores)

***

### cpuModel?

> `optional` **cpuModel?**: `string`

Defined in: [src/resources/placement/types.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L117)

Required CPU compatibility evidence.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`cpuModel`](PlacementRequest.md#cpumodel)

***

### eligibility?

> `optional` **eligibility?**: (`node`) => `boolean`

Defined in: [src/resources/placement/types.ts:138](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L138)

Explicit application hard constraint, evaluated on a defensive observation.

#### Parameters

##### node

[`NodeCapacity`](NodeCapacity.md)

#### Returns

`boolean`

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`eligibility`](PlacementRequest.md#eligibility)

***

### exclude?

> `optional` **exclude?**: `object`

Defined in: [src/resources/fleet/placement.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L28)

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

Defined in: [src/resources/placement/types.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L121)

Request exclusions add to policy exclusions.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`excludedNodes`](PlacementRequest.md#excludednodes)

***

### guestType?

> `optional` **guestType?**: `"qemu"` \| `"lxc"`

Defined in: [src/resources/placement/types.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L108)

Target native guest storage capability; default qemu.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`guestType`](PlacementRequest.md#guesttype)

***

### hardware?

> `optional` **hardware?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L118)

Required hardware mapping/device labels.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`hardware`](PlacementRequest.md#hardware)

***

### includeRejected?

> `optional` **includeRejected?**: `boolean`

Defined in: [src/resources/placement/types.ts:123](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L123)

Include ineligible candidates with explanations; default false.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`includeRejected`](PlacementRequest.md#includerejected)

***

### labels?

> `optional` **labels?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/resources/placement/types.ts:119](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L119)

Required application labels.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`labels`](PlacementRequest.md#labels)

***

### memory

> **memory**: `number`

Defined in: [src/resources/placement/types.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L111)

Requested memory in MiB, positive integer.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`memory`](PlacementRequest.md#memory)

***

### network?

> `optional` **network?**: `string`

Defined in: [src/resources/placement/types.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L115)

Required network/VNet.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`network`](PlacementRequest.md#network)

***

### preferences?

> `optional` **preferences?**: `object`

Defined in: [src/resources/placement/types.ts:141](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L141)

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

[`PlacementRequest`](PlacementRequest.md).[`preferences`](PlacementRequest.md#preferences)

***

### preferredRegion?

> `optional` **preferredRegion?**: `string`

Defined in: [src/resources/fleet/placement.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L17)

Preferred region contributes scoring only; it never overrides required regions.

***

### region?

> `optional` **region?**: `string`

Defined in: [src/resources/fleet/placement.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L16)

Required exact region.

***

### reservations?

> `optional` **reservations?**: readonly [`PlacementReservation`](PlacementReservation.md)[]

Defined in: [src/resources/placement/types.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L124)

Explicit caller-owned reservation snapshot.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`reservations`](PlacementRequest.md#reservations)

***

### score?

> `optional` **score?**: (`candidate`) => `number`

Defined in: [src/resources/placement/types.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L147)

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

Defined in: [src/resources/placement/types.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L112)

Requested disk capacity with explicit units.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`storage`](PlacementRequest.md#storage)

***

### storageBackend?

> `optional` **storageBackend?**: `string`

Defined in: [src/resources/placement/types.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L113)

Required native backend type.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`storageBackend`](PlacementRequest.md#storagebackend)

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:114](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L114)

Required storage ID.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`storageId`](PlacementRequest.md#storageid)

***

### strategy?

> `optional` **strategy?**: [`PlacementStrategy`](../type-aliases/PlacementStrategy.md)

Defined in: [src/resources/placement/types.ts:122](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L122)

Ranking strategy; default least-utilized.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`strategy`](PlacementRequest.md#strategy)

***

### strict?

> `optional` **strict?**: `boolean`

Defined in: [src/resources/fleet/placement.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L35)

Strict observation policy; default partial with diagnostics available through capacity().

***

### template?

> `optional` **template?**: `string`

Defined in: [src/resources/placement/types.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L116)

Required template volume.

#### Inherited from

[`PlacementRequest`](PlacementRequest.md).[`template`](PlacementRequest.md#template)

***

### weights?

> `optional` **weights?**: `object`

Defined in: [src/resources/placement/types.ts:125](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L125)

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
