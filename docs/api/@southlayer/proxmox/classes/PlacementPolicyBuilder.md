# Class: PlacementPolicyBuilder

Defined in: [src/resources/placement/policy.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L55)

Pure policy builder; build snapshots do not reserve or modify infrastructure.

## Constructors

### Constructor

> **new PlacementPolicyBuilder**(`preset?`): `PlacementPolicyBuilder`

Defined in: [src/resources/placement/policy.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L58)

Copies a preset; defaults to conservative admission.

#### Parameters

##### preset?

[`PlacementPolicy`](../interfaces/PlacementPolicy.md) = `defaultPlacementPolicy`

#### Returns

`PlacementPolicyBuilder`

## Methods

### allowNodes()

> **allowNodes**(`nodes`): `this`

Defined in: [src/resources/placement/policy.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L82)

Restricts eligible node names, intersecting request restrictions.

#### Parameters

##### nodes

readonly `string`[]

#### Returns

`this`

***

### allowThin()

> **allowThin**(`enabled?`): `this`

Defined in: [src/resources/placement/policy.ts:90](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L90)

Permits observed thin backends without inventing physical capacity.

#### Parameters

##### enabled?

`boolean` = `true`

#### Returns

`this`

***

### build()

> **build**(): [`PlacementPolicy`](../interfaces/PlacementPolicy.md)

Defined in: [src/resources/placement/policy.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L106)

Returns a defensive policy snapshot.

#### Returns

[`PlacementPolicy`](../interfaces/PlacementPolicy.md)

***

### cpuOvercommit()

> **cpuOvercommit**(`ratio`): `this`

Defined in: [src/resources/placement/policy.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L66)

Selects explicit vCPU overcommit per logical CPU.

#### Parameters

##### ratio

`number`

#### Returns

`this`

***

### excludeNodes()

> **excludeNodes**(`nodes`): `this`

Defined in: [src/resources/placement/policy.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L86)

Adds policy exclusions that requests cannot override.

#### Parameters

##### nodes

readonly `string`[]

#### Returns

`this`

***

### maxAge()

> **maxAge**(`milliseconds`): `this`

Defined in: [src/resources/placement/policy.ts:102](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L102)

Sets observation freshness limit in milliseconds.

#### Parameters

##### milliseconds

`number`

#### Returns

`this`

***

### memoryOvercommit()

> **memoryOvercommit**(`ratio`): `this`

Defined in: [src/resources/placement/policy.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L70)

Selects explicit configured memory overcommit.

#### Parameters

##### ratio

`number`

#### Returns

`this`

***

### minimumRemaining()

> **minimumRemaining**(`cpu`, `memoryMiB`, `storage`): `this`

Defined in: [src/resources/placement/policy.ts:94](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L94)

Sets remaining vCPU/MiB/byte floors after requested allocation.

#### Parameters

##### cpu

`number`

##### memoryMiB

`number`

##### storage

`` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

#### Returns

`this`

***

### reserveMemory()

> **reserveMemory**(`mib`): `this`

Defined in: [src/resources/placement/policy.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L74)

Reserves host RAM in MiB.

#### Parameters

##### mib

`number`

#### Returns

`this`

***

### reserveStorage()

> **reserveStorage**(`size`): `this`

Defined in: [src/resources/placement/policy.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L78)

Reserves backend capacity using explicit units.

#### Parameters

##### size

`` `${number}B` `` \| `` `${number}K` `` \| `` `${number}M` `` \| `` `${number}G` `` \| `` `${number}T` `` \| `` `${number}KiB` `` \| `` `${number}MiB` `` \| `` `${number}GiB` `` \| `` `${number}TiB` `` \| `` `${number}KB` `` \| `` `${number}MB` `` \| `` `${number}GB` `` \| `` `${number}TB` ``

#### Returns

`this`

***

### from()

> `static` **from**(`policy`): `PlacementPolicyBuilder`

Defined in: [src/resources/placement/policy.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/policy.ts#L62)

Creates an independent builder from a policy snapshot.

#### Parameters

##### policy

[`PlacementPolicy`](../interfaces/PlacementPolicy.md)

#### Returns

`PlacementPolicyBuilder`
