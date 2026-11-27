# Class: StorageVolume

Defined in: [src/resources/storage/volume.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/volume.ts#L21)

One native volume. No automatic detach, cleanup, copy or guest disk operations are performed.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/storage/volume.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/volume.ts#L27)

Fully qualified native volume ID.

## Methods

### delete()

> **delete**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/storage/volume.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/volume.ts#L79)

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

***

### info()

> **info**(`options?`): `Promise`\<[`VolumeAttributes`](../interfaces/VolumeAttributes.md)\>

Defined in: [src/resources/storage/volume.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/volume.ts#L32)

Reads full volume attributes; backing paths are remote metadata only.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VolumeAttributes`](../interfaces/VolumeAttributes.md)\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/storage/volume.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/volume.ts#L53)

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
