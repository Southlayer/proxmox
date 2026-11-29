# Function: simulatePlacement()

> **simulatePlacement**(`snapshot`, `requests`, `policy?`, `select?`): [`SimulationResult`](../interfaces/SimulationResult.md)[]

Defined in: [src/resources/placement/simulation.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/simulation.ts#L23)

Simulates greedily in input order against one snapshot; no global-optimality or actual reservation guarantee.

## Parameters

### snapshot

[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)

### requests

readonly [`SimulationRequest`](../interfaces/SimulationRequest.md)[]

### policy?

[`PlacementPolicy`](../../interfaces/PlacementPolicy.md) = `defaultPlacementPolicy`

### select?

(`request`) => [`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)

## Returns

[`SimulationResult`](../interfaces/SimulationResult.md)[]
