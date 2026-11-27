# Class: Backups

Defined in: [src/resources/backups/backups.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/backups.ts#L17)

Native backup entry point, currently exposing cluster-wide scheduled jobs.

## Constructors

### Constructor

> **new Backups**(`scope`): `Backups`

Defined in: [src/resources/backups/backups.ts:24](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/backups.ts#L24)

Retains inert client dependencies without listing jobs or creating timers.

#### Parameters

##### scope

`BackupScope`

#### Returns

`Backups`

## Accessors

### jobs

#### Get Signature

> **get** **jobs**(): [`BackupJobs`](BackupJobs.md)

Defined in: [src/resources/backups/backups.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/backups.ts#L20)

Lazy native scheduled jobs, distinct from running vzdump tasks.

##### Returns

[`BackupJobs`](BackupJobs.md)
