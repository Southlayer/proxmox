# Class: VMSnapshots

Defined in: [src/resources/qemu/snapshots.ts:70](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/snapshots.ts#L70)

Inert snapshot collection, sharing normal API and task lifecycle.

## Constructors

### Constructor

> **new VMSnapshots**(`scope`): `VMSnapshots`

Defined in: [src/resources/qemu/snapshots.ts:72](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/snapshots.ts#L72)

Creates a VM scope without listing or checking storage capabilities.

#### Parameters

##### scope

`VmScope`

#### Returns

`VMSnapshots`

## Methods

### create()

> **create**(`name`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/snapshots.ts:87](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/snapshots.ts#L87)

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

Defined in: [src/resources/qemu/snapshots.ts:82](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/snapshots.ts#L82)

Creates an inert real-snapshot handle; current is deliberately rejected.

#### Parameters

##### name

`string`

#### Returns

[`VMSnapshot`](VMSnapshot.md)

***

### list()

> **list**(`options?`): `Promise`\<[`VMSnapshotInfo`](../interfaces/VMSnapshotInfo.md)[]\>

Defined in: [src/resources/qemu/snapshots.ts:74](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/snapshots.ts#L74)

Lists native snapshot tree entries including the current pseudo-entry; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMSnapshotInfo`](../interfaces/VMSnapshotInfo.md)[]\>
