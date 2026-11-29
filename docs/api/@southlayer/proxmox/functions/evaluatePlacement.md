# Function: evaluatePlacement()

> **evaluatePlacement**(`snapshot`, `request`, `suppliedPolicy?`, `now?`): [`PlacementCandidate`](../interfaces/PlacementCandidate.md)[]

Defined in: [src/resources/placement/engine.ts:151](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/engine.ts#L151)

Evaluates a snapshot without network activity, persistence, reservation or provisioning side effects.

## Parameters

### snapshot

[`CapacitySnapshot`](../interfaces/CapacitySnapshot.md)

### request

[`PlacementRequest`](../interfaces/PlacementRequest.md)

### suppliedPolicy?

[`PlacementPolicy`](../interfaces/PlacementPolicy.md) = `defaultPlacementPolicy`

### now?

`number` = `...`

## Returns

[`PlacementCandidate`](../interfaces/PlacementCandidate.md)[]
