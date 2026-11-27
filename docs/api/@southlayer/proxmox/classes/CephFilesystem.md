# Class: CephFilesystem

Defined in: [src/resources/ceph/filesystems.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L121)

One native filesystem; no automatic mounting, pool destruction or storage cleanup.

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/ceph/filesystems.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L127)

Native filesystem name.

## Methods

### delete()

> **delete**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/filesystems.ts:142](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L142)

Explicitly destroys this filesystem; data-pool/storage cleanup requires independent boolean opt-ins.

#### Parameters

##### options

[`CephFilesystemDeleteOptions`](../interfaces/CephFilesystemDeleteOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native task; native disabled-storage/reference checks remain authoritative, never bypassed.

***

### info()

> **info**(`options?`): `Promise`\<[`CephFilesystemInfo`](../interfaces/CephFilesystemInfo.md) \| `undefined`\>

Defined in: [src/resources/ceph/filesystems.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L132)

Reads this filesystem's association entry through the native list, not an invented GET fs/{name} endpoint.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephFilesystemInfo`](../interfaces/CephFilesystemInfo.md) \| `undefined`\>
