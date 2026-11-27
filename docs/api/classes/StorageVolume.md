# Class: StorageVolume

Defined in: [src/resources/storage/volume.ts:21](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/volume.ts#L21)

One native volume. No automatic detach, cleanup, copy or guest disk operations are performed.

## Constructors

### Constructor

> **new StorageVolume**(`scope`, `id`): `StorageVolume`

Defined in: [src/resources/storage/volume.ts:23](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/volume.ts#L23)

Validates the qualified ID without accessing storage or the SDK host filesystem.

#### Parameters

##### scope

`StorageScope`

##### id

`string`

Fully qualified native volume ID.

#### Returns

`StorageVolume`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/storage/volume.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/volume.ts#L25)

Fully qualified native volume ID.

## Methods

### delete()

> **delete**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/storage/volume.ts:77](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/volume.ts#L77)

Irreversibly deletes this explicit volume after native protection/access checks.

#### Parameters

##### options

[`VolumeDeleteOptions`](../interfaces/VolumeDeleteOptions.md)

destroy:true is mandatory; delay is optional native waiting in seconds.

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Existing task handle, or null when the server confirms synchronous completion.

#### Throws

Never retried; local cancellation does not undo deletion.

---

### info()

> **info**(`options?`): `Promise`\<[`VolumeAttributes`](../interfaces/VolumeAttributes.md)\>

Defined in: [src/resources/storage/volume.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/volume.ts#L30)

Reads full volume attributes; backing paths are remote metadata only.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VolumeAttributes`](../interfaces/VolumeAttributes.md)\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/storage/volume.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/volume.ts#L51)

Explicitly updates notes/protection; backend support and access checks remain native.

#### Parameters

##### config

[`VolumeAttributeUpdate`](../interfaces/VolumeAttributeUpdate.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

#### Throws

A malformed acknowledgement leaves the write outcome unknown.
