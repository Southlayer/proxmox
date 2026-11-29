# Interface: CapacityProvider

Defined in: src/resources/placement/types.ts:59

Read-only provider; constructing it must perform no I/O.

## Methods

### snapshot()

> **snapshot**(`options?`): `Promise`\<[`CapacitySnapshot`](CapacitySnapshot.md)\>

Defined in: src/resources/placement/types.ts:60

Collects bounded observations explicitly, honoring cancellation.

#### Parameters

##### options?

[`ReadOptions`](ReadOptions.md)

#### Returns

`Promise`\<[`CapacitySnapshot`](CapacitySnapshot.md)\>
