# Class: NodeStorages

Defined in: [src/resources/storage/storage.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L38)

Storage availability on one node, distinct from cluster-wide storage definitions.

## Constructors

### Constructor

> **new NodeStorages**(`raw`, `node`, `getTasks`): `NodeStorages`

Defined in: [src/resources/storage/storage.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L40)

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

Defined in: [src/resources/storage/storage.ts:76](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L76)

Creates an inert node-local storage handle; no capacity query or activation occurs.

#### Parameters

##### id

`string`

#### Returns

[`Storage`](Storage.md)

---

### list()

> **list**(`options?`): `Promise`\<[`StorageStatus`](../interfaces/StorageStatus.md)[]\>

Defined in: [src/resources/storage/storage.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/storage.ts#L48)

Lists ACL-filtered backend availability once. Native capacity may describe thin logical space.

#### Parameters

##### options?

[`NodeStorageListOptions`](../interfaces/NodeStorageListOptions.md) = `{}`

#### Returns

`Promise`\<[`StorageStatus`](../interfaces/StorageStatus.md)[]\>
