# Class: ReplicationJob

Defined in: [src/resources/replication/index.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L85)

Explicit configuration and node-scoped observations for one native job.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/replication/index.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L89)

Stable native job identifier.

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:100](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L100)

Updates native config synchronously; target is immutable and cannot silently be changed.

#### Parameters

##### config

[`ReplicationConfig`](../interfaces/ReplicationConfig.md)

##### options?

[`ReplicationWriteOptions`](../interfaces/ReplicationWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:142](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L142)

Requests asynchronous native removal. Remote target volumes are preserved unless explicitly selected.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### disable()

> **disable**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L117)

Disables scheduled execution without deleting volumes.

#### Parameters

##### options?

[`ReplicationWriteOptions`](../interfaces/ReplicationWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### enable()

> **enable**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L113)

Enables native scheduled execution; no immediate synchronization implied.

#### Parameters

##### options?

[`ReplicationWriteOptions`](../interfaces/ReplicationWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/replication/index.ts:94](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L94)

Reads configuration and digest; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### scheduleNow()

> **scheduleNow**(`node`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L134)

Schedules native execution as soon as possible, not a completed sync or an invented UPID.

#### Parameters

##### node

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### status()

> **status**(`node`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/replication/index.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L121)

Reads source-node status including native last_sync/error fields; missing remains missing.

#### Parameters

##### node

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>
