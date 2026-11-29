# Class: Placement

Defined in: [src/resources/placement/index.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L31)

Combines a read-only observation provider and pure admission/ranking engine.

## Constructors

### Constructor

> **new Placement**(`provider`, `policy?`): `Placement`

Defined in: [src/resources/placement/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L34)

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

Defined in: [src/resources/placement/index.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L51)

Collects a snapshot once and ranks eligible nodes; does not reserve or provision anything.

#### Parameters

##### request

[`PlacementRequest`](../../interfaces/PlacementRequest.md)

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `...`

#### Returns

`Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]\>

***

### simulate()

> **simulate**(`requests`, `policy?`): `Promise`\<[`SimulationResult`](../interfaces/SimulationResult.md)[]\>

Defined in: [src/resources/placement/index.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/index.ts#L41)

Collects one read-only capacity snapshot and simulates sequential allocations without reserving resources.

#### Parameters

##### requests

readonly [`SimulationRequest`](../interfaces/SimulationRequest.md)[]

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `...`

#### Returns

`Promise`\<[`SimulationResult`](../interfaces/SimulationResult.md)[]\>
