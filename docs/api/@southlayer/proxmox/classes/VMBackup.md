# Class: VMBackup

Defined in: [src/resources/backups/backups.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/backups.ts#L60)

Guest-specific backup convenience using the same native node vzdump operation.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/backups/backups.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/backups.ts#L75)

Explicitly backs up this guest; mode controls native stop/suspend behavior.
Pruning defaults off. Null means native no-task acceptance, not a completed or recoverable backup.

#### Parameters

##### config

[`BackupOptions`](../interfaces/BackupOptions.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>
