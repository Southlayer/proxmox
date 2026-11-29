# Interface: CapacityProvider

Defined in: [src/resources/placement/types.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L59)

Read-only provider; constructing it must perform no I/O.

## Methods

### snapshot()

> **snapshot**(`options?`): `Promise`\<[`CapacitySnapshot`](CapacitySnapshot.md)\>

Defined in: [src/resources/placement/types.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L60)

Collects bounded observations explicitly, honoring cancellation.

#### Parameters

##### options?

[`ReadOptions`](ReadOptions.md)

#### Returns

`Promise`\<[`CapacitySnapshot`](CapacitySnapshot.md)\>
