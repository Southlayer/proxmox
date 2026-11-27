# Class: SDNController

Defined in: [src/resources/sdn/controllers.ts:153](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L153)

Lazy controller handle with explicit native writes.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/controllers.ts:159](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L159)

Native controller ID.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/controllers.ts:164](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L164)

Reads native selected-view controller data and digest.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:187](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L187)

Explicitly stages controller removal; never applies configuration.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:174](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L174)

Updates verified fields of the specified type; use digest for optimistic concurrency.

#### Parameters

##### config

[`ControllerSettings`](../type-aliases/ControllerSettings.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
