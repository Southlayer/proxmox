# Interface: StorageWriteOptions

Defined in: [src/resources/storage/types.ts:122](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L122)

Optional concurrency guard and explicit field removal for native mutations.

## Properties

### delete?

> `optional` **delete?**: readonly `string`[]

Defined in: [src/resources/storage/types.ts:125](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L125)

Explicit native property names to remove on update.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/storage/types.ts:124](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L124)

Native configuration digest.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/storage/types.ts:123](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L123)

Local cancellation; does not roll back native effects.
