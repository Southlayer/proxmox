# Type Alias: StorageConfiguration

> **StorageConfiguration** = [`StorageSettings`](../interfaces/StorageSettings.md) & ([`FileStorageSettings`](FileStorageSettings.md) \| [`BlockStorageSettings`](BlockStorageSettings.md) \| [`PBSStorageSettings`](../interfaces/PBSStorageSettings.md))

Defined in: [src/resources/storage/types.ts:102](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L102)

Discriminated backend settings; unsupported native extensions remain available through raw API access.
