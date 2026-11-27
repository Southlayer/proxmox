# Class: VMSnapshots

Defined in: [src/resources/qemu/snapshots.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L70)

Inert snapshot collection, sharing normal API and task lifecycle.

## Methods

### create()

> **create**(`name`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/snapshots.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L89)

Creates a snapshot task; requires VM.Snapshot and storage snapshot support.

#### Parameters

##### name

`string`

##### options?

[`SnapshotCreateOptions`](../interfaces/SnapshotCreateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### get()

> **get**(`name`): [`VMSnapshot`](VMSnapshot.md)

Defined in: [src/resources/qemu/snapshots.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L84)

Creates an inert real-snapshot handle; current is deliberately rejected.

#### Parameters

##### name

`string`

#### Returns

[`VMSnapshot`](VMSnapshot.md)

***

### list()

> **list**(`options?`): `Promise`\<[`VMSnapshotInfo`](../interfaces/VMSnapshotInfo.md)[]\>

Defined in: [src/resources/qemu/snapshots.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L76)

Lists native snapshot tree entries including the current pseudo-entry; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMSnapshotInfo`](../interfaces/VMSnapshotInfo.md)[]\>
