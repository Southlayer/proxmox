# Class: PveCapacityProvider

Defined in: [src/resources/placement/provider.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/provider.ts#L18)

Single-cluster provider with bounded node workers; no placement/execution side effects.

## Implements

- [`CapacityProvider`](../interfaces/CapacityProvider.md)

## Constructors

### Constructor

> **new PveCapacityProvider**(`client`, `cluster?`): `PveCapacityProvider`

Defined in: [src/resources/placement/provider.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/provider.ts#L20)

Saves independent client and application cluster identity without network access.

#### Parameters

##### client

[`ProxmoxClient`](ProxmoxClient.md)

##### cluster?

`string` = `"local"`

#### Returns

`PveCapacityProvider`

## Methods

### snapshot()

> **snapshot**(`options?`, `evidence?`): `Promise`\<[`PveCapacitySnapshot`](../placement/interfaces/PveCapacitySnapshot.md)\>

Defined in: [src/resources/placement/provider.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/provider.ts#L25)

Collects visible allocations, host status, maintenance and node storage with at most four active node workers.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

##### evidence?

[`CapacityEvidenceRequest`](../interfaces/CapacityEvidenceRequest.md) = `{}`

#### Returns

`Promise`\<[`PveCapacitySnapshot`](../placement/interfaces/PveCapacitySnapshot.md)\>

#### Implementation of

[`CapacityProvider`](../interfaces/CapacityProvider.md).[`snapshot`](../interfaces/CapacityProvider.md#snapshot)
