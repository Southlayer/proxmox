# Interface: ImageDescriptor

Defined in: [src/resources/storage/catalog.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L24)

One storage-qualified volume observation with native units and unavailable fields retained.

## Properties

### content?

> `optional` **content?**: [`StorageContentType`](../type-aliases/StorageContentType.md)

Defined in: [src/resources/storage/catalog.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L27)

Caller-selected native category; absent means unclassified, never guessed from suffix.

***

### node

> **node**: `string`

Defined in: [src/resources/storage/catalog.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L25)

Native node where volume visibility was observed.

***

### storage

> **storage**: `string`

Defined in: [src/resources/storage/catalog.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L26)

Native storage ID.

***

### volume

> **volume**: [`StorageVolumeInfo`](StorageVolumeInfo.md)

Defined in: [src/resources/storage/catalog.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L28)

Existing typed native volume metadata.
