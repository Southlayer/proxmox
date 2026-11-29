# Interface: ImageCatalogOptions

Defined in: [src/resources/storage/catalog.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L18)

Explicit image discovery scope; content is a native category, not an invented image registry.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### content?

> `optional` **content?**: [`StorageContentType`](../type-aliases/StorageContentType.md)

Defined in: [src/resources/storage/catalog.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L21)

Native category: iso, vztmpl, import, images, rootdir, backup or snippets.

***

### node

> **node**: `string`

Defined in: [src/resources/storage/catalog.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L19)

Native node identity.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### storage?

> `optional` **storage?**: `string`

Defined in: [src/resources/storage/catalog.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L20)

Optional native storage ID.
