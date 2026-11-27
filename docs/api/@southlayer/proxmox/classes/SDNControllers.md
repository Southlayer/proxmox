# Class: SDNControllers

Defined in: [src/resources/sdn/controllers.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L118)

Explicit cluster controller configuration, not a BGP/EVPN operational routing engine.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:138](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L138)

Stages a native controller; does not apply shared configuration.

#### Parameters

##### config

[`ControllerConfiguration`](../type-aliases/ControllerConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`id`): [`SDNController`](SDNController.md)

Defined in: [src/resources/sdn/controllers.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L134)

Returns an inert controller handle.

#### Parameters

##### id

`string`

#### Returns

[`SDNController`](SDNController.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/controllers.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L124)

Lists native desired/running/pending controllers, without creating handles for each row.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
