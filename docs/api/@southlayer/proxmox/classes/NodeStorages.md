# Class: NodeStorages

Defined in: [src/resources/storage/storage.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/storage.ts#L39)

Storage availability on one node, distinct from cluster-wide storage definitions.

## Constructors

### Constructor

> **new NodeStorages**(`raw`, `node`, `getTasks`): `NodeStorages`

Defined in: [src/resources/storage/storage.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/storage.ts#L41)

Retains authenticated node scope without probing devices or mounting storage.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

##### node

`string`

##### getTasks

() => [`Tasks`](Tasks.md)

#### Returns

`NodeStorages`

## Methods

### get()

> **get**(`id`): [`Storage`](Storage.md)

Defined in: [src/resources/storage/storage.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/storage.ts#L77)

Creates an inert node-local storage handle; no capacity query or activation occurs.

#### Parameters

##### id

`string`

#### Returns

[`Storage`](Storage.md)

***

### list()

> **list**(`options?`): `Promise`\<[`StorageStatus`](../interfaces/StorageStatus.md)[]\>

Defined in: [src/resources/storage/storage.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/storage.ts#L49)

Lists ACL-filtered backend availability once. Native capacity may describe thin logical space.

#### Parameters

##### options?

[`NodeStorageListOptions`](../interfaces/NodeStorageListOptions.md) = `{}`

#### Returns

`Promise`\<[`StorageStatus`](../interfaces/StorageStatus.md)[]\>
