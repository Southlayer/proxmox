# Type Alias: StorageConfiguration

> **StorageConfiguration** = [`StorageSettings`](../interfaces/StorageSettings.md) & ([`FileStorageSettings`](FileStorageSettings.md) \| [`BlockStorageSettings`](BlockStorageSettings.md) \| [`PBSStorageSettings`](../interfaces/PBSStorageSettings.md))

Defined in: [src/resources/storage/types.ts:102](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L102)

Discriminated backend settings; unsupported native extensions remain available through raw API access.
