# Class: BackupJob

Defined in: [src/resources/backups/jobs.ts:74](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L74)

One native cluster schedule. It is not a currently running backup task.

## Constructors

### Constructor

> **new BackupJob**(`scope`, `id`): `BackupJob`

Defined in: [src/resources/backups/jobs.ts:76](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L76)

Validates a job identity without reading or executing it.

#### Parameters

##### scope

`BackupScope`

##### id

`string`

Native job ID.

#### Returns

`BackupJob`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/backups/jobs.ts:78](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L78)

Native job ID.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`BackupJobInfo`](../interfaces/BackupJobInfo.md)\>

Defined in: [src/resources/backups/jobs.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L83)

Reads native configuration; no configuration digest is exposed by this pinned API.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`BackupJobInfo`](../interfaces/BackupJobInfo.md)\>

---

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/backups/jobs.ts:124](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L124)

Removes the native schedule only; never cancels tasks or deletes existing backups.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/backups/jobs.ts:90](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/jobs.ts#L90)

Explicitly changes a schedule or enabled flag; native concurrent updates require application coordination.

#### Parameters

##### config

[`BackupJobUpdate`](../type-aliases/BackupJobUpdate.md)

##### options?

[`BackupJobWriteOptions`](../interfaces/BackupJobWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
