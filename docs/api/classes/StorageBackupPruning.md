# Class: StorageBackupPruning

Defined in: [src/resources/backups/pruning.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/pruning.ts#L53)

Explicit native prune preview and destruction; never invoked by discovery or restore.

## Constructors

### Constructor

> **new StorageBackupPruning**(`scope`): `StorageBackupPruning`

Defined in: [src/resources/backups/pruning.ts:55](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/pruning.ts#L55)

Retains node/storage scope without reading or removing backups.

#### Parameters

##### scope

`StorageScope`

#### Returns

`StorageBackupPruning`

## Methods

### preview()

> **preview**(`options?`): `Promise`\<[`BackupPruneEntry`](../interfaces/BackupPruneEntry.md)[]\>

Defined in: [src/resources/backups/pruning.ts:57](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/pruning.ts#L57)

Computes a native nonbinding preview; subsequent concurrent backup changes can alter deletion results.

#### Parameters

##### options?

[`BackupPruneOptions`](../interfaces/BackupPruneOptions.md) = `{}`

#### Returns

`Promise`\<[`BackupPruneEntry`](../interfaces/BackupPruneEntry.md)[]\>

---

### prune()

> **prune**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/backups/pruning.ts:70](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/pruning.ts#L70)

Irreversibly prunes native unprotected standard-named backups using explicitly supplied retention.

#### Parameters

##### options

[`BackupPruneOptions`](../interfaces/BackupPruneOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native prune task; no dry-run result or deletion set is cached or assumed.
