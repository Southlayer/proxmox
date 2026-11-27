# Class: CephDaemon

Defined in: [src/resources/ceph/daemons.ts:138](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L138)

One MON/MGR/MDS resource; node association and cluster identity remain separate.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/ceph/daemons.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L145)

Native daemon ID.

## Methods

### delete()

> **delete**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:186](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L186)

Explicitly destroys this daemon; native safety checks remain authoritative and racy evidence is not a guarantee.
MON removal does not automatically remove a colocated MGR. No other daemon is selected for cleanup.

#### Parameters

##### options

[`CephDaemonDeleteOptions`](../interfaces/CephDaemonDeleteOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### restart()

> **restart**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:157](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L157)

Explicit daemon restart, potentially disrupting availability; returns the native service task.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:166](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L166)

Explicit daemon start, without choosing another daemon or performing failover orchestration.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### status()

> **status**(`options?`): `Promise`\<[`CephDaemonInfo`](../interfaces/CephDaemonInfo.md) \| `undefined`\>

Defined in: [src/resources/ceph/daemons.ts:151](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L151)

Reads this daemon's current entry through the native list; absence is ACL/state-sensitive.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephDaemonInfo`](../interfaces/CephDaemonInfo.md) \| `undefined`\>

***

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/daemons.ts:175](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/daemons.ts#L175)

Explicit daemon stop, potentially affecting quorum/data availability; no automatic safety override.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
