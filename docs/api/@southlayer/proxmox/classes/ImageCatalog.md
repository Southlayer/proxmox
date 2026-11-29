# Class: ImageCatalog

Defined in: [src/resources/storage/catalog.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L77)

Unified native image/archive/ISO discovery without automatic downloads or implicit provisioning.

## Methods

### content()

> **content**(`node`, `storage`): [`StorageContent`](StorageContent.md)

Defined in: [src/resources/storage/catalog.ts:135](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L135)

Returns the existing native storage-content resource for explicit download/upload/import/delete operations and checksum options.

#### Parameters

##### node

`string`

##### storage

`string`

#### Returns

[`StorageContent`](StorageContent.md)

***

### list()

> **list**(`options`): `Promise`\<[`ImageDescriptor`](../interfaces/ImageDescriptor.md)[]\>

Defined in: [src/resources/storage/catalog.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/catalog.ts#L81)

Collects explicit node/storage content with bounded backend concurrency.

#### Parameters

##### options

[`ImageCatalogOptions`](../interfaces/ImageCatalogOptions.md)

#### Returns

`Promise`\<[`ImageDescriptor`](../interfaces/ImageDescriptor.md)[]\>
