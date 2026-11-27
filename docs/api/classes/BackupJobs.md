# Class: BackupJobs

Defined in: [src/resources/backups/jobs.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L40)

Cluster-native scheduled backups; no cron process or timers run inside the SDK.

## Constructors

### Constructor

> **new BackupJobs**(`scope`): `BackupJobs`

Defined in: [src/resources/backups/jobs.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L42)

Retains authenticated client dependencies without listing or scheduling work.

#### Parameters

##### scope

`BackupScope`

#### Returns

`BackupJobs`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`BackupJob`](BackupJob.md)\>

Defined in: [src/resources/backups/jobs.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L58)

Explicitly creates a native schedule; pruning is off unless pruneAfterBackup:true.

#### Parameters

##### config

[`BackupJobConfiguration`](../interfaces/BackupJobConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`BackupJob`](BackupJob.md)\>

A lazy handle for the caller-supplied job ID after the native null acknowledgement.

---

### get()

> **get**(`id`): [`BackupJob`](BackupJob.md)

Defined in: [src/resources/backups/jobs.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L52)

Creates an inert job handle, without asserting remote existence.

#### Parameters

##### id

`string`

#### Returns

[`BackupJob`](BackupJob.md)

---

### list()

> **list**(`options?`): `Promise`\<[`BackupJobInfo`](../interfaces/BackupJobInfo.md)[]\>

Defined in: [src/resources/backups/jobs.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L44)

Lists schedules and native next-run information; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`BackupJobInfo`](../interfaces/BackupJobInfo.md)[]\>
