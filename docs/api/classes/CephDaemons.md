# Class: CephDaemons\<Kind\>

Defined in: [src/resources/ceph/daemons.ts:92](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L92)

Typed native MON/MGR/MDS collection; conditional creation reflects one actual schema difference.

## Type Parameters

### Kind

`Kind` _extends_ [`CephDaemonType`](../type-aliases/CephDaemonType.md) = [`CephDaemonType`](../type-aliases/CephDaemonType.md)

## Constructors

### Constructor

> **new CephDaemons**\<`Kind`\>(`scope`, `kind`): `CephDaemons`\<`Kind`\>

Defined in: [src/resources/ceph/daemons.ts:94](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L94)

Validates fixed resource kind without native discovery, timers or daemon changes.

#### Parameters

##### scope

`CephScope`

##### kind

`Kind`

#### Returns

`CephDaemons`\<`Kind`\>

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:115](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L115)

Explicitly creates a daemon on the requesting node; MON creation can natively auto-create the first MGR.

#### Parameters

##### config

[`CephDaemonCreate`](../type-aliases/CephDaemonCreate.md)\<`Kind`\>

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native task; acknowledgement does not establish healthy quorum or successful failover.

---

### get()

> **get**(`id`): [`CephDaemon`](CephDaemon.md)

Defined in: [src/resources/ceph/daemons.ts:109](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L109)

Returns an inert daemon handle without proving existence or selecting replacement nodes.

#### Parameters

##### id

`string`

#### Returns

[`CephDaemon`](CephDaemon.md)

---

### list()

> **list**(`options?`): `Promise`\<[`CephDaemonInfo`](../interfaces/CephDaemonInfo.md)[]\>

Defined in: [src/resources/ceph/daemons.ts:101](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L101)

Lists native cluster-visible/configured daemons; local directory/service flags remain raw evidence.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephDaemonInfo`](../interfaces/CephDaemonInfo.md)[]\>
