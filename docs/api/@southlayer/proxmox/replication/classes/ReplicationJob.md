# Class: ReplicationJob

Defined in: [src/resources/replication/index.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L109)

Explicit configuration and node-scoped observations for one native job.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/replication/index.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L113)

Stable native job identifier.

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L124)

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

Defined in: [src/resources/replication/index.ts:186](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L186)

Requests asynchronous native removal. Remote target volumes are preserved unless explicitly selected.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### disable()

> **disable**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:141](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L141)

Disables scheduled execution without deleting volumes.

#### Parameters

##### options?

[`ReplicationWriteOptions`](../interfaces/ReplicationWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### enable()

> **enable**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:137](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L137)

Enables native scheduled execution; no immediate synchronization implied.

#### Parameters

##### options?

[`ReplicationWriteOptions`](../interfaces/ReplicationWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/replication/index.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L118)

Reads configuration and digest; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### observation()

> **observation**(`node`, `options?`): `Promise`\<[`ReplicationObservation`](../interfaces/ReplicationObservation.md)\>

Defined in: [src/resources/replication/index.ts:158](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L158)

Reads typed native synchronization evidence without treating schedule acceptance as completion.

#### Parameters

##### node

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ReplicationObservation`](../interfaces/ReplicationObservation.md)\>

***

### scheduleNow()

> **scheduleNow**(`node`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:178](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L178)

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

Defined in: [src/resources/replication/index.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L145)

Reads source-node status including native last_sync/error fields; missing remains missing.

#### Parameters

##### node

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>
