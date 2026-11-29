# Interface: SimulationResult

Defined in: [src/resources/placement/simulation.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L16)

Greedy input-order proposal with explicit rejection evidence.

## Properties

### candidate?

> `optional` **candidate?**: [`PlacementCandidate`](../../interfaces/PlacementCandidate.md)

Defined in: [src/resources/placement/simulation.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L18)

Selected best eligible candidate, absent when unplaceable.

***

### candidates

> **candidates**: [`PlacementCandidate`](../../interfaces/PlacementCandidate.md)[]

Defined in: [src/resources/placement/simulation.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L19)

All considered candidates including rejections.

***

### id

> **id**: `string`

Defined in: [src/resources/placement/simulation.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L17)

Original application request.

***

### reservations

> **reservations**: [`PlacementReservation`](../../interfaces/PlacementReservation.md)[]

Defined in: [src/resources/placement/simulation.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L20)

Defensive outstanding reservations after this simulated request.
