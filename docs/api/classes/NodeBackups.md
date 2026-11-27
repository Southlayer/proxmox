# Class: NodeBackups

Defined in: [src/resources/backups/backups.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/backups.ts#L27)

Explicit node backup requests; no backup selection or pruning is inferred.

## Constructors

### Constructor

> **new NodeBackups**(`scope`, `node`): `NodeBackups`

Defined in: [src/resources/backups/backups.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/backups.ts#L29)

Creates an inert node backup resource.

#### Parameters

##### scope

`BackupScope`

##### node

`string`

#### Returns

`NodeBackups`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/backups/backups.ts:39](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/backups.ts#L39)

Submits native vzdump once for an explicit selection.

#### Parameters

##### config

[`NodeBackupConfiguration`](../type-aliases/NodeBackupConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Native task, or null for the native OK/no-task response when no selected guest is local.

#### Throws

Local cancellation does not stop backup or undo native guest state transitions.
