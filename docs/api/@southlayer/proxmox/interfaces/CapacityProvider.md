# Interface: CapacityProvider

Defined in: [src/resources/placement/types.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L65)

Read-only provider; constructing it must perform no I/O.

## Methods

### snapshot()

> **snapshot**(`options?`, `evidence?`): `Promise`\<[`CapacitySnapshot`](CapacitySnapshot.md)\>

Defined in: [src/resources/placement/types.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L66)

Collects bounded observations explicitly, honoring cancellation.

#### Parameters

##### options?

[`ReadOptions`](ReadOptions.md)

##### evidence?

[`CapacityEvidenceRequest`](CapacityEvidenceRequest.md)

#### Returns

`Promise`\<[`CapacitySnapshot`](CapacitySnapshot.md)\>
