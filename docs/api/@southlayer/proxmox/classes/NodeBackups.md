# Class: NodeBackups

Defined in: [src/resources/backups/backups.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/backups.ts#L29)

Explicit node backup requests; no backup selection or pruning is inferred.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/backups/backups.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/backups.ts#L43)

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
