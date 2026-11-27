# Class: Storage

Defined in: [src/resources/storage/storage.ts:86](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L86)

Native storage access on a requesting node, sharing existing transport and task state.

## Constructors

### Constructor

> **new Storage**(`scope`): `Storage`

Defined in: [src/resources/storage/storage.ts:99](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L99)

Creates a local handle without network or filesystem access.

#### Parameters

##### scope

`StorageScope`

#### Returns

`Storage`

## Accessors

### content

#### Get Signature

> **get** **content**(): [`StorageContent`](StorageContent.md)

Defined in: [src/resources/storage/storage.ts:95](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L95)

Lazy native content access; no scans or orphan cleanup are implicit.

##### Returns

[`StorageContent`](StorageContent.md)

---

### pruning

#### Get Signature

> **get** **pruning**(): [`StorageBackupPruning`](StorageBackupPruning.md)

Defined in: [src/resources/storage/storage.ts:89](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L89)

Lazy explicit backup retention preview/pruning. Discovery and restore never prune.

##### Returns

[`StorageBackupPruning`](StorageBackupPruning.md)

## Methods

### status()

> **status**(`options?`): `Promise`\<[`StorageStatus`](../interfaces/StorageStatus.md)\>

Defined in: [src/resources/storage/storage.ts:104](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L104)

Reads availability and native capacity bytes; does not certify physical free space or backup integrity.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`StorageStatus`](../interfaces/StorageStatus.md)\>
