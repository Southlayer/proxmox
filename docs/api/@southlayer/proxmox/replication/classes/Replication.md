# Class: Replication

Defined in: [src/resources/replication/index.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L77)

Cluster replication configuration; no independent scheduler, database or storage engine.

## Methods

### create()

> **create**(`id`, `target`, `config?`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L93)

Creates a native local storage replication job; requires VM.Replicate and compatible volumes.

#### Parameters

##### id

`string`

##### target

`string`

##### config?

[`ReplicationConfig`](../interfaces/ReplicationConfig.md) = `{}`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### get()

> **get**(`id`): [`ReplicationJob`](ReplicationJob.md)

Defined in: [src/resources/replication/index.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L88)

Creates an inert job handle; does not resolve its current source node.

#### Parameters

##### id

`string`

#### Returns

[`ReplicationJob`](ReplicationJob.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/replication/index.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L81)

Lists ACL-visible jobs; requires VM.Audit per guest.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
