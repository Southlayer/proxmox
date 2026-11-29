# Interface: ImageDescriptor

Defined in: src/resources/storage/catalog.ts:24

One storage-qualified volume observation with native units and unavailable fields retained.

## Properties

### content?

> `optional` **content?**: [`StorageContentType`](../type-aliases/StorageContentType.md)

Defined in: src/resources/storage/catalog.ts:27

Caller-selected native category; absent means unclassified, never guessed from suffix.

***

### node

> **node**: `string`

Defined in: src/resources/storage/catalog.ts:25

Native node where volume visibility was observed.

***

### storage

> **storage**: `string`

Defined in: src/resources/storage/catalog.ts:26

Native storage ID.

***

### volume

> **volume**: [`StorageVolumeInfo`](StorageVolumeInfo.md)

Defined in: src/resources/storage/catalog.ts:28

Existing typed native volume metadata.
