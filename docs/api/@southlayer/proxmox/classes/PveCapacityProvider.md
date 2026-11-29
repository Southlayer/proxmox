# Class: PveCapacityProvider

Defined in: [src/resources/placement/provider.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/provider.ts#L12)

Single-cluster provider with bounded node workers; no placement/execution side effects.

## Implements

- [`CapacityProvider`](../interfaces/CapacityProvider.md)

## Constructors

### Constructor

> **new PveCapacityProvider**(`client`, `cluster?`): `PveCapacityProvider`

Defined in: [src/resources/placement/provider.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/provider.ts#L14)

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

> **snapshot**(`options?`): `Promise`\<[`CapacitySnapshot`](../interfaces/CapacitySnapshot.md)\>

Defined in: [src/resources/placement/provider.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/provider.ts#L19)

Collects visible allocations, host status, maintenance and node storage with at most four active node workers.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CapacitySnapshot`](../interfaces/CapacitySnapshot.md)\>

#### Implementation of

[`CapacityProvider`](../interfaces/CapacityProvider.md).[`snapshot`](../interfaces/CapacityProvider.md#snapshot)
