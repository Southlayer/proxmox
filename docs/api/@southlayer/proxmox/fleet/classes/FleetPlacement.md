# Class: FleetPlacement

Defined in: [src/resources/fleet/placement.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L38)

Reuses the existing single-cluster eligibility and ranking engine.

## Constructors

### Constructor

> **new FleetPlacement**(`fleet`): `FleetPlacement`

Defined in: [src/resources/fleet/placement.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L40)

Retains an inert registry reference.

#### Parameters

##### fleet

[`ProxmoxFleet`](ProxmoxFleet.md)

#### Returns

`FleetPlacement`

## Methods

### capacity()

> **capacity**(`request`, `evidence?`): `Promise`\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>

Defined in: [src/resources/fleet/placement.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L42)

Collects qualified capacity with safe partial-cluster observations; no remote reservations.

#### Parameters

##### request

[`FleetPlacementRequest`](../../interfaces/FleetPlacementRequest.md)

##### evidence?

[`CapacityEvidenceRequest`](../../interfaces/CapacityEvidenceRequest.md)

#### Returns

`Promise`\<[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)\>

***

### find()

> **find**(`request`, `policy?`): `Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]\>

Defined in: [src/resources/fleet/placement.ts:256](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L256)

Ranks selected clusters together; hard eligibility remains authoritative.

#### Parameters

##### request

[`FleetPlacementRequest`](../../interfaces/FleetPlacementRequest.md)

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `defaultPlacementPolicy`

#### Returns

`Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]\>

***

### revalidate()

> **revalidate**(`candidate`, `request`, `policy?`): `Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)\>

Defined in: [src/resources/fleet/placement.ts:213](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L213)

Rechecks an explicitly selected candidate against fresh evidence and current registry restrictions; never reserves capacity.

#### Parameters

##### candidate

[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)

##### request

[`FleetPlacementRequest`](../../interfaces/FleetPlacementRequest.md)

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `defaultPlacementPolicy`

#### Returns

`Promise`\<[`PlacementCandidate`](../../interfaces/PlacementCandidate.md)\>

***

### simulate()

> **simulate**(`requests`, `policy?`): `Promise`\<[`SimulationResult`](../../placement/interfaces/SimulationResult.md)[]\>

Defined in: [src/resources/fleet/placement.ts:149](https://github.com/Southlayer/proxmox/blob/main/src/resources/fleet/placement.ts#L149)

Greedily simulates a finite heterogeneous batch from one broad qualified capacity snapshot.

#### Parameters

##### requests

readonly ([`FleetPlacementRequest`](../../interfaces/FleetPlacementRequest.md) & `object`)[]

##### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `defaultPlacementPolicy`

#### Returns

`Promise`\<[`SimulationResult`](../../placement/interfaces/SimulationResult.md)[]\>
