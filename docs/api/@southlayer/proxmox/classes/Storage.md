# Class: Storage

Defined in: [src/resources/storage/storage.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/storage.ts#L86)

Native storage access on a requesting node, sharing existing transport and task state.

## Accessors

### content

#### Get Signature

> **get** **content**(): [`StorageContent`](StorageContent.md)

Defined in: [src/resources/storage/storage.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/storage.ts#L95)

Lazy native content access; no scans or orphan cleanup are implicit.

##### Returns

[`StorageContent`](StorageContent.md)

***

### pruning

#### Get Signature

> **get** **pruning**(): [`StorageBackupPruning`](StorageBackupPruning.md)

Defined in: [src/resources/storage/storage.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/storage.ts#L89)

Lazy explicit backup retention preview/pruning. Discovery and restore never prune.

##### Returns

[`StorageBackupPruning`](StorageBackupPruning.md)

## Methods

### status()

> **status**(`options?`): `Promise`\<[`StorageStatus`](../interfaces/StorageStatus.md)\>

Defined in: [src/resources/storage/storage.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/storage.ts#L106)

Reads availability and native capacity bytes; does not certify physical free space or backup integrity.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`StorageStatus`](../interfaces/StorageStatus.md)\>
