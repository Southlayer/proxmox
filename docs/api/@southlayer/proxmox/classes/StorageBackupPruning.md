# Class: StorageBackupPruning

Defined in: [src/resources/backups/pruning.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/pruning.ts#L53)

Explicit native prune preview and destruction; never invoked by discovery or restore.

## Methods

### preview()

> **preview**(`options?`): `Promise`\<[`BackupPruneEntry`](../interfaces/BackupPruneEntry.md)[]\>

Defined in: [src/resources/backups/pruning.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/pruning.ts#L59)

Computes a native nonbinding preview; subsequent concurrent backup changes can alter deletion results.

#### Parameters

##### options?

[`BackupPruneOptions`](../interfaces/BackupPruneOptions.md) = `{}`

#### Returns

`Promise`\<[`BackupPruneEntry`](../interfaces/BackupPruneEntry.md)[]\>

***

### prune()

> **prune**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/backups/pruning.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/pruning.ts#L72)

Irreversibly prunes native unprotected standard-named backups using explicitly supplied retention.

#### Parameters

##### options

[`BackupPruneOptions`](../interfaces/BackupPruneOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native prune task; no dry-run result or deletion set is cached or assumed.
