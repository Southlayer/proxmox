# Class: StorageDefinitions

Defined in: [src/resources/storage/definitions.ts:45](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L45)

Cluster-wide definitions, distinct from node capacity and stored content.

## Constructors

### Constructor

> **new StorageDefinitions**(`raw`): `StorageDefinitions`

Defined in: [src/resources/storage/definitions.ts:47](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L47)

Shares authenticated native access without fetching storage state.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

#### Returns

`StorageDefinitions`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`StorageDefinitionInfo`](../interfaces/StorageDefinitionInfo.md) \| `null`\>

Defined in: [src/resources/storage/definitions.ts:71](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L71)

Explicitly registers storage. Native plugin hooks may mount/activate it and create directories or credentials.

#### Parameters

##### config

[`StorageConfiguration`](../type-aliases/StorageConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`StorageDefinitionInfo`](../interfaces/StorageDefinitionInfo.md) \| `null`\>

Native generated configuration (potentially sensitive), or null on older servers.

#### Throws

No retries; failed activation can leave a definition registered.

---

### get()

> **get**(`id`): [`StorageDefinition`](StorageDefinition.md)

Defined in: [src/resources/storage/definitions.ts:64](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L64)

Creates an inert definition handle; does not activate or mount a backend.

#### Parameters

##### id

`string`

#### Returns

[`StorageDefinition`](StorageDefinition.md)

---

### list()

> **list**(`options?`): `Promise`\<[`StorageDefinitionInfo`](../interfaces/StorageDefinitionInfo.md)[]\>

Defined in: [src/resources/storage/definitions.ts:49](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L49)

Lists ACL-filtered definitions; requires Datastore.Audit or AllocateSpace for each result.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`StorageDefinitionInfo`](../interfaces/StorageDefinitionInfo.md)[]\>
