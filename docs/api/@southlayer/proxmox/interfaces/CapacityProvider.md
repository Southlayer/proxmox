# Interface: CapacityProvider

Defined in: [src/resources/placement/types.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L61)

Read-only provider; constructing it must perform no I/O.

## Methods

### snapshot()

> **snapshot**(`options?`, `evidence?`): `Promise`\<[`CapacitySnapshot`](CapacitySnapshot.md)\>

Defined in: [src/resources/placement/types.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L62)

Collects bounded observations explicitly, honoring cancellation.

#### Parameters

##### options?

[`ReadOptions`](ReadOptions.md)

##### evidence?

[`CapacityEvidenceRequest`](CapacityEvidenceRequest.md)

#### Returns

`Promise`\<[`CapacitySnapshot`](CapacitySnapshot.md)\>
