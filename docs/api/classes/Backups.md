# Class: Backups

Defined in: [src/resources/backups/backups.ts:17](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/backups.ts#L17)

Native backup entry point, currently exposing cluster-wide scheduled jobs.

## Constructors

### Constructor

> **new Backups**(`scope`): `Backups`

Defined in: [src/resources/backups/backups.ts:24](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/backups.ts#L24)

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

Defined in: [src/resources/backups/backups.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/backups.ts#L20)

Lazy native scheduled jobs, distinct from running vzdump tasks.

##### Returns

[`BackupJobs`](BackupJobs.md)
