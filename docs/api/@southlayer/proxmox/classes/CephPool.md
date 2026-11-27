# Class: CephPool

Defined in: [src/resources/ceph/pools.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L54)

One native pool; changing replicas or deleting data is explicit and never automatically retried.

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/resources/ceph/pools.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L60)

Native pool name.

## Methods

### delete()

> **delete**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/pools.ts:155](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L155)

Irreversibly deletes this explicit pool; native in-use checks stay enabled unless force:true.
Related Proxmox storage definitions are never removed. EC profile cleanup separately defaults false.

#### Parameters

##### options

[`CephPoolDeleteOptions`](../interfaces/CephPoolDeleteOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### status()

> **status**(`options?`): `Promise`\<[`CephPoolInfo`](../interfaces/CephPoolInfo.md)\>

Defined in: [src/resources/ceph/pools.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L65)

Reads the actual pool status endpoint, not its directory index; verbose preserves native statistics/application data.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`CephPoolInfo`](../interfaces/CephPoolInfo.md)\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/pools.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/pools.ts#L83)

Updates explicit native settings. Replica/CRUSH changes inspect current type/replicas first.
Reductions require allowReplicationReduction:true; size requires minSize because native size resets the minimum.
No native digest exists: coordinate concurrent writers externally; inspection is not an atomic guarantee.

#### Parameters

##### config

[`CephPoolSettings`](../interfaces/CephPoolSettings.md)

##### options?

[`CephPoolUpdateOptions`](../interfaces/CephPoolUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
