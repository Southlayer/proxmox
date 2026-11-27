# Class: Backups

Defined in: [src/resources/backups/backups.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/backups.ts#L17)

Native backup entry point, currently exposing cluster-wide scheduled jobs.

## Accessors

### jobs

#### Get Signature

> **get** **jobs**(): [`BackupJobs`](BackupJobs.md)

Defined in: [src/resources/backups/backups.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/backups.ts#L20)

Lazy native scheduled jobs, distinct from running vzdump tasks.

##### Returns

[`BackupJobs`](BackupJobs.md)
