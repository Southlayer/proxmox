# Class: VMBackup

Defined in: [src/resources/backups/backups.ts:56](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/backups.ts#L56)

Guest-specific backup convenience using the same native node vzdump operation.

## Constructors

### Constructor

> **new VMBackup**(`scope`, `node`, `vmid`): `VMBackup`

Defined in: [src/resources/backups/backups.ts:58](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/backups.ts#L58)

Creates an inert guest backup handle; node placement can stale after migration.

#### Parameters

##### scope

`BackupScope`

##### node

`string`

##### vmid

`number`

#### Returns

`VMBackup`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/backups/backups.ts:69](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/backups.ts#L69)

Explicitly backs up this guest; mode controls native stop/suspend behavior.
Pruning defaults off. Null means native no-task acceptance, not a completed or recoverable backup.

#### Parameters

##### config

[`BackupOptions`](../interfaces/BackupOptions.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>
