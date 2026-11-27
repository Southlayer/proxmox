# Class: CephFilesystems

Defined in: [src/resources/ceph/filesystems.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L77)

Native filesystem collection; no distributed POSIX protocol, SDK mounting or independent pool architecture.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/filesystems.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L97)

Explicitly creates native CephFS and its name_data/name_metadata pools; never registers Proxmox storage.
Native creation requires existing running/standby MDS and rejects preexisting backing pools.

#### Parameters

##### config

[`CephFilesystemConfiguration`](../interfaces/CephFilesystemConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### get()

> **get**(`name`): [`CephFilesystem`](CephFilesystem.md)

Defined in: [src/resources/ceph/filesystems.ts:91](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L91)

Creates an inert filesystem handle without checking existence or creating pools.

#### Parameters

##### name

`string`

#### Returns

[`CephFilesystem`](CephFilesystem.md)

***

### list()

> **list**(`options?`): `Promise`\<[`CephFilesystemInfo`](../interfaces/CephFilesystemInfo.md)[]\>

Defined in: [src/resources/ceph/filesystems.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L83)

Lists native filesystem/pool associations without checking guest mounts or metadata-server readiness.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephFilesystemInfo`](../interfaces/CephFilesystemInfo.md)[]\>
