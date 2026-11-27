# Class: SDNController

Defined in: [src/resources/sdn/controllers.ts:151](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/controllers.ts#L151)

Lazy controller handle with explicit native writes.

## Constructors

### Constructor

> **new SDNController**(`scope`, `id`): `SDNController`

Defined in: [src/resources/sdn/controllers.ts:153](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/controllers.ts#L153)

Validates identity without querying remote configuration.

#### Parameters

##### scope

`NetworkScope`

##### id

`string`

Native controller ID.

#### Returns

`SDNController`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/controllers.ts:155](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/controllers.ts#L155)

Native controller ID.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/controllers.ts:160](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/controllers.ts#L160)

Reads native selected-view controller data and digest.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:183](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/controllers.ts#L183)

Explicitly stages controller removal; never applies configuration.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:170](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/controllers.ts#L170)

Updates verified fields of the specified type; use digest for optimistic concurrency.

#### Parameters

##### config

[`ControllerSettings`](../type-aliases/ControllerSettings.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
