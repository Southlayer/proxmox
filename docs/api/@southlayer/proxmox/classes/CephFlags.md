# Class: CephFlags

Defined in: [src/resources/ceph/flags.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/flags.ts#L66)

Explicit cluster-scoped flags through verified /cluster/ceph endpoints; no hidden suppression/restoration.

## Methods

### list()

> **list**(`options?`): `Promise`\<[`CephFlagInfo`](../interfaces/CephFlagInfo.md)[]\>

Defined in: [src/resources/ceph/flags.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/flags.ts#L72)

Lists native flag states/descriptions; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CephFlagInfo`](../interfaces/CephFlagInfo.md)[]\>

***

### set()

> **set**(`name`, `value`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/ceph/flags.ts:101](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/flags.ts#L101)

Explicitly sets/clears one flag synchronously; can suppress recovery, I/O, scrubbing or autoscaling.

#### Parameters

##### name

[`CephFlagName`](../type-aliases/CephFlagName.md)

##### value

`boolean`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

Native acknowledgement, not a fabricated task or automatic future restoration.

***

### status()

> **status**(`name`, `options?`): `Promise`\<`boolean`\>

Defined in: [src/resources/ceph/flags.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/flags.ts#L88)

Reads one explicit native flag; no automatic lease or cluster readiness conclusion.

#### Parameters

##### name

[`CephFlagName`](../type-aliases/CephFlagName.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`boolean`\>

***

### update()

> **update**(`changes`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/ceph/flags.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/flags.ts#L127)

Explicitly changes only supplied flags through the native bulk worker, returning its UPID.
Native batch changes are not an atomic transaction; partial failures require reconciliation.

#### Parameters

##### changes

[`CephFlagChanges`](../type-aliases/CephFlagChanges.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
