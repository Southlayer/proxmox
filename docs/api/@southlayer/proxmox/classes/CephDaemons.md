# Class: CephDaemons\<Kind\>

Defined in: [src/resources/ceph/daemons.ts:92](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L92)

Typed native MON/MGR/MDS collection; conditional creation reflects one actual schema difference.

## Type Parameters

### Kind

`Kind` *extends* [`CephDaemonType`](../type-aliases/CephDaemonType.md) = [`CephDaemonType`](../type-aliases/CephDaemonType.md)

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L117)

Explicitly creates a daemon on the requesting node; MON creation can natively auto-create the first MGR.

#### Parameters

##### config

[`CephDaemonCreate`](../type-aliases/CephDaemonCreate.md)\<`Kind`\>

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native task; acknowledgement does not establish healthy quorum or successful failover.

***

### get()

> **get**(`id`): [`CephDaemon`](CephDaemon.md)

Defined in: [src/resources/ceph/daemons.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L111)

Returns an inert daemon handle without proving existence or selecting replacement nodes.

#### Parameters

##### id

`string`

#### Returns

[`CephDaemon`](CephDaemon.md)

***

### list()

> **list**(`options?`): `Promise`\<[`CephDaemonInfo`](../interfaces/CephDaemonInfo.md)[]\>

Defined in: [src/resources/ceph/daemons.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L103)

Lists native cluster-visible/configured daemons; local directory/service flags remain raw evidence.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephDaemonInfo`](../interfaces/CephDaemonInfo.md)[]\>
