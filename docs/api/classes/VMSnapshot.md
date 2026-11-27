# Class: VMSnapshot

Defined in: [src/resources/qemu/snapshots.ts:108](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L108)

Explicit snapshot reads, rollback and deletion. No implicit guest stop/restart workflow.

## Constructors

### Constructor

> **new VMSnapshot**(`scope`, `name`): `VMSnapshot`

Defined in: [src/resources/qemu/snapshots.ts:110](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L110)

Validates a real snapshot name without network requests.

#### Parameters

##### scope

`VmScope`

##### name

`string`

Snapshot identifier.

#### Returns

`VMSnapshot`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/qemu/snapshots.ts:112](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L112)

Snapshot identifier.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

Defined in: [src/resources/qemu/snapshots.ts:117](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L117)

Reads the saved VM configuration; requires VM.Audit, does not fetch current config.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

---

### delete()

> **delete**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/snapshots.ts:141](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L141)

Deletes this storage snapshot; force is opt-in and can leave storage artifacts.

#### Parameters

##### options?

[`SnapshotDeleteOptions`](../interfaces/SnapshotDeleteOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### rollback()

> **rollback**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/snapshots.ts:131](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L131)

Rolls back disks/config and possibly RAM, replacing later guest state.
Snapshots with RAM start automatically upstream even if start=false.
Requires VM.Snapshot or VM.Snapshot.Rollback. Returns a native task.

#### Parameters

##### options?

[`SnapshotRollbackOptions`](../interfaces/SnapshotRollbackOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
