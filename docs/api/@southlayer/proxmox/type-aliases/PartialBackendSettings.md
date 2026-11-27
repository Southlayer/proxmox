# Type Alias: PartialBackendSettings\<Settings\>

> **PartialBackendSettings**\<`Settings`\> = `Settings` *extends* [`StorageConfiguration`](StorageConfiguration.md) ? `Partial`\<`Omit`\<`Settings`, `"id"` \| `"type"`\>\> & `Pick`\<`Settings`, `"type"`\> : `never`

Defined in: [src/resources/storage/types.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L108)

Backend-specific patch shape: retains the required type discriminator and makes mutable fields optional.
Distributes over backend unions; native immutable fields remain subject to runtime validation.

## Type Parameters

### Settings

`Settings` *extends* [`StorageConfiguration`](StorageConfiguration.md)

One or more supported storage backend configurations.
