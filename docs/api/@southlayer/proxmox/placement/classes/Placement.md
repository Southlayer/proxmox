# Class: Placement

Defined in: [src/resources/placement/index.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L27)

Combines a read-only observation provider and pure admission/ranking engine.

## Constructors

### Constructor

> **new Placement**(`provider`, `policy?`): `Placement`

Defined in: [src/resources/placement/index.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L30)

Saves an inert provider; no observations are collected until find().

#### Parameters

##### provider

[`CapacityProvider`](../../interfaces/CapacityProvider.md)

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `defaultPlacementPolicy`

#### Returns

`Placement`

## Methods

### find()

> **find**(`request`, `policy?`): `Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]\>

Defined in: [src/resources/placement/index.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L37)

Collects a snapshot once and ranks eligible nodes; does not reserve or provision anything.

#### Parameters

##### request

[`PlacementRequest`](../../interfaces/PlacementRequest.md)

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `...`

#### Returns

`Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]\>
