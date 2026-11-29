# Class: FleetPlacement

Defined in: [src/resources/fleet/placement.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L27)

Reuses the existing single-cluster eligibility and ranking engine.

## Constructors

### Constructor

> **new FleetPlacement**(`fleet`): `FleetPlacement`

Defined in: [src/resources/fleet/placement.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L29)

Retains an inert registry reference.

#### Parameters

##### fleet

[`ProxmoxFleet`](ProxmoxFleet.md)

#### Returns

`FleetPlacement`

## Methods

### capacity()

> **capacity**(`request`): `Promise`\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>

Defined in: [src/resources/fleet/placement.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L31)

Collects qualified capacity with safe partial-cluster observations; no remote reservations.

#### Parameters

##### request

[`FleetPlacementRequest`](../../interfaces/FleetPlacementRequest.md)

#### Returns

`Promise`\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>

***

### find()

> **find**(`request`, `policy?`): `Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]\>

Defined in: [src/resources/fleet/placement.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L95)

Ranks selected clusters together; hard eligibility remains authoritative.

#### Parameters

##### request

[`FleetPlacementRequest`](../../interfaces/FleetPlacementRequest.md)

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `defaultPlacementPolicy`

#### Returns

`Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]\>
