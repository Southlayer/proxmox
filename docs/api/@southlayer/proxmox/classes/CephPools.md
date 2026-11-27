# Class: CephPools

Defined in: [src/resources/ceph/pools.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L19)

Native Ceph pools, separate from Proxmox storage definitions and guest disks.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/pools.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L39)

Explicitly creates a replicated or native RBD EC data/metadata pair; storage registration stays separate.
Native EC may create an EC profile. No SDK replication engine or implicit Proxmox storage definition exists.

#### Parameters

##### config

[`CephPoolConfiguration`](../interfaces/CephPoolConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### get()

> **get**(`name`): [`CephPool`](CephPool.md)

Defined in: [src/resources/ceph/pools.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L33)

Creates an inert pool handle, without checking existence or usable capacity.

#### Parameters

##### name

`string`

#### Returns

[`CephPool`](CephPool.md)

***

### list()

> **list**(`options?`): `Promise`\<[`CephPoolInfo`](../interfaces/CephPoolInfo.md)[]\>

Defined in: [src/resources/ceph/pools.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L25)

Lists native pool settings/usage; no resource object is allocated per pool.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephPoolInfo`](../interfaces/CephPoolInfo.md)[]\>
