# Class: VMSnapshot

Defined in: [src/resources/qemu/snapshots.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L110)

Explicit snapshot reads, rollback and deletion. No implicit guest stop/restart workflow.

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/qemu/snapshots.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L116)

Snapshot identifier.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

Defined in: [src/resources/qemu/snapshots.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L121)

Reads the saved VM configuration; requires VM.Audit, does not fetch current config.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/snapshots.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L145)

Deletes this storage snapshot; force is opt-in and can leave storage artifacts.

#### Parameters

##### options?

[`SnapshotDeleteOptions`](../interfaces/SnapshotDeleteOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### rollback()

> **rollback**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/snapshots.ts:135](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L135)

Rolls back disks/config and possibly RAM, replacing later guest state.
Snapshots with RAM start automatically upstream even if start=false.
Requires VM.Snapshot or VM.Snapshot.Rollback. Returns a native task.

#### Parameters

##### options?

[`SnapshotRollbackOptions`](../interfaces/SnapshotRollbackOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
