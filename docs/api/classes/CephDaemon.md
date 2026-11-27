# Class: CephDaemon

Defined in: [src/resources/ceph/daemons.ts:136](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L136)

One MON/MGR/MDS resource; node association and cluster identity remain separate.

## Constructors

### Constructor

> **new CephDaemon**(`scope`, `kind`, `id`): `CephDaemon`

Defined in: [src/resources/ceph/daemons.ts:138](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L138)

Validates explicit native identity locally; construction performs no network requests.

#### Parameters

##### scope

`CephScope`

##### kind

[`CephDaemonType`](../type-aliases/CephDaemonType.md)

##### id

`string`

Native daemon ID.

#### Returns

`CephDaemon`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/ceph/daemons.ts:141](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L141)

Native daemon ID.

## Methods

### delete()

> **delete**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:182](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L182)

Explicitly destroys this daemon; native safety checks remain authoritative and racy evidence is not a guarantee.
MON removal does not automatically remove a colocated MGR. No other daemon is selected for cleanup.

#### Parameters

##### options

[`CephDaemonDeleteOptions`](../interfaces/CephDaemonDeleteOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### restart()

> **restart**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:153](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L153)

Explicit daemon restart, potentially disrupting availability; returns the native service task.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:162](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L162)

Explicit daemon start, without choosing another daemon or performing failover orchestration.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### status()

> **status**(`options?`): `Promise`\<[`CephDaemonInfo`](../interfaces/CephDaemonInfo.md) \| `undefined`\>

Defined in: [src/resources/ceph/daemons.ts:147](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L147)

Reads this daemon's current entry through the native list; absence is ACL/state-sensitive.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephDaemonInfo`](../interfaces/CephDaemonInfo.md) \| `undefined`\>

---

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:171](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/daemons.ts#L171)

Explicit daemon stop, potentially affecting quorum/data availability; no automatic safety override.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
