# Class: LXCSnapshots

Defined in: [src/resources/lxc/snapshots.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L22)

Native container disk/config snapshots; no QEMU RAM-state abstraction.

## Methods

### configuration()

> **configuration**(`name`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/lxc/snapshots.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L64)

Reads saved native configuration without rolling back.

#### Parameters

##### name

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### create()

> **create**(`name`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/snapshots.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L45)

Creates a snapshot; backend support and VM.Snapshot privilege remain native requirements.

#### Parameters

##### name

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### delete()

> **delete**(`name`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/snapshots.ts:90](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L90)

Deletes a storage snapshot; force is explicit and can leave storage artifacts.

#### Parameters

##### name

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### list()

> **list**(`options?`): `Promise`\<[`LXCSnapshotInfo`](../interfaces/LXCSnapshotInfo.md)[]\>

Defined in: [src/resources/lxc/snapshots.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L30)

Lists native snapshot tree including current; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`LXCSnapshotInfo`](../interfaces/LXCSnapshotInfo.md)[]\>

***

### rollback()

> **rollback**(`name`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/snapshots.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L74)

Replaces container disk/config state; start after rollback is opt-in.

#### Parameters

##### name

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
