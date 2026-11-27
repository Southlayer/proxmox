# Class: BackupJob

Defined in: [src/resources/backups/jobs.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L76)

One native cluster schedule. It is not a currently running backup task.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/backups/jobs.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L82)

Native job ID.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`BackupJobInfo`](../interfaces/BackupJobInfo.md)\>

Defined in: [src/resources/backups/jobs.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L87)

Reads native configuration; no configuration digest is exposed by this pinned API.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`BackupJobInfo`](../interfaces/BackupJobInfo.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/backups/jobs.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L128)

Removes the native schedule only; never cancels tasks or deletes existing backups.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/backups/jobs.ts:94](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/jobs.ts#L94)

Explicitly changes a schedule or enabled flag; native concurrent updates require application coordination.

#### Parameters

##### config

[`BackupJobUpdate`](../type-aliases/BackupJobUpdate.md)

##### options?

[`BackupJobWriteOptions`](../interfaces/BackupJobWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
