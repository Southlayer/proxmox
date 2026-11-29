# Class: Placement

Defined in: [src/resources/placement/index.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L26)

Combines a read-only observation provider and pure admission/ranking engine.

## Constructors

### Constructor

> **new Placement**(`provider`, `policy?`): `Placement`

Defined in: [src/resources/placement/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L29)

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

Defined in: [src/resources/placement/index.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L36)

Collects a snapshot once and ranks eligible nodes; does not reserve or provision anything.

#### Parameters

##### request

[`PlacementRequest`](../../interfaces/PlacementRequest.md)

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `...`

#### Returns

`Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]\>
