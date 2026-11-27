# Class: BackupJobs

Defined in: [src/resources/backups/jobs.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L40)

Cluster-native scheduled backups; no cron process or timers run inside the SDK.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`BackupJob`](BackupJob.md)\>

Defined in: [src/resources/backups/jobs.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L60)

Explicitly creates a native schedule; pruning is off unless pruneAfterBackup:true.

#### Parameters

##### config

[`BackupJobConfiguration`](../interfaces/BackupJobConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`BackupJob`](BackupJob.md)\>

A lazy handle for the caller-supplied job ID after the native null acknowledgement.

***

### get()

> **get**(`id`): [`BackupJob`](BackupJob.md)

Defined in: [src/resources/backups/jobs.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L54)

Creates an inert job handle, without asserting remote existence.

#### Parameters

##### id

`string`

#### Returns

[`BackupJob`](BackupJob.md)

***

### list()

> **list**(`options?`): `Promise`\<[`BackupJobInfo`](../interfaces/BackupJobInfo.md)[]\>

Defined in: [src/resources/backups/jobs.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L46)

Lists schedules and native next-run information; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`BackupJobInfo`](../interfaces/BackupJobInfo.md)[]\>
