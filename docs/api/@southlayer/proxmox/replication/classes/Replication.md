# Class: Replication

Defined in: [src/resources/replication/index.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L53)

Cluster replication configuration; no independent scheduler, database or storage engine.

## Methods

### create()

> **create**(`id`, `target`, `config?`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/replication/index.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L69)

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

Defined in: [src/resources/replication/index.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L64)

Creates an inert job handle; does not resolve its current source node.

#### Parameters

##### id

`string`

#### Returns

[`ReplicationJob`](ReplicationJob.md)

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/replication/index.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L57)

Lists ACL-visible jobs; requires VM.Audit per guest.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
