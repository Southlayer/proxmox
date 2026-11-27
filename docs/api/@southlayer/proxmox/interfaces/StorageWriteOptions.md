# Interface: StorageWriteOptions

Defined in: [src/resources/storage/types.ts:125](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L125)

Optional concurrency guard and explicit field removal for native mutations.

## Properties

### delete?

> `optional` **delete?**: readonly `string`[]

Defined in: [src/resources/storage/types.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L128)

Explicit native property names to remove on update.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/storage/types.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L127)

Native configuration digest.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/storage/types.ts:126](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L126)

Local cancellation; does not roll back native effects.
