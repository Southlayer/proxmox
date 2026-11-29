# Class: SDNController

Defined in: [src/resources/sdn/controllers.ts:191](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L191)

Lazy controller handle with explicit native writes.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/controllers.ts:197](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L197)

Native controller ID.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/controllers.ts:202](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L202)

Reads native selected-view controller data and digest.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:225](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L225)

Explicitly stages controller removal; never applies configuration.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:212](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L212)

Updates verified fields of the specified type; use digest for optimistic concurrency.

#### Parameters

##### config

[`ControllerSettings`](../type-aliases/ControllerSettings.md) \| [`ISISControllerSettings`](../interfaces/ISISControllerSettings.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
