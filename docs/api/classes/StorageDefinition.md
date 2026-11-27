# Class: StorageDefinition

Defined in: [src/resources/storage/definitions.ts:86](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L86)

A cluster storage definition; deleting it is different from deleting its volumes.

## Constructors

### Constructor

> **new StorageDefinition**(`raw`, `id`): `StorageDefinition`

Defined in: [src/resources/storage/definitions.ts:88](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L88)

Validates identity locally, without connecting or mounting storage.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

##### id

`string`

Native storage ID.

#### Returns

`StorageDefinition`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/storage/definitions.ts:90](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L90)

Native storage ID.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`StorageDefinitionInfo`](../interfaces/StorageDefinitionInfo.md)\>

Defined in: [src/resources/storage/definitions.ts:95](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L95)

Reads native backend settings and digest; requires Datastore.Allocate. Raw data can be sensitive.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`StorageDefinitionInfo`](../interfaces/StorageDefinitionInfo.md)\>

---

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/storage/definitions.ts:127](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L127)

Explicitly unregisters storage and its ACLs through native plugin hooks; never deletes individual volumes.

#### Parameters

##### options?

[`StorageWriteOptions`](../interfaces/StorageWriteOptions.md) = `{}`

Optional native digest and local cancellation; removals are not accepted.

#### Returns

`Promise`\<`void`\>

#### Throws

Native reference checks can reject deletion; submitted writes are never retried.

---

### update()

> **update**(`config`, `options?`): `Promise`\<[`StorageDefinitionInfo`](../interfaces/StorageDefinitionInfo.md) \| `null`\>

Defined in: [src/resources/storage/definitions.ts:106](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/definitions.ts#L106)

Explicitly updates mutable native settings; use disable to enable/disable, never a hidden mount operation.

#### Parameters

##### config

[`StorageUpdate`](../type-aliases/StorageUpdate.md)

Backend discriminator is used for validation and is not sent on update.

##### options?

[`StorageWriteOptions`](../interfaces/StorageWriteOptions.md) = `{}`

Optional digest and explicit native property removals.

#### Returns

`Promise`\<[`StorageDefinitionInfo`](../interfaces/StorageDefinitionInfo.md) \| `null`\>

Native generated configuration or null; does not assert backend health.
