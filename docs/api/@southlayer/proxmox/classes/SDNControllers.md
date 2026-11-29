# Class: SDNControllers

Defined in: [src/resources/sdn/controllers.ts:156](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L156)

Explicit cluster controller configuration, not a BGP/EVPN operational routing engine.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:176](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L176)

Stages a native controller; does not apply shared configuration.

#### Parameters

##### config

[`ISISControllerConfiguration`](../interfaces/ISISControllerConfiguration.md) \| [`ControllerConfiguration`](../type-aliases/ControllerConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`id`): [`SDNController`](SDNController.md)

Defined in: [src/resources/sdn/controllers.ts:172](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L172)

Returns an inert controller handle.

#### Parameters

##### id

`string`

#### Returns

[`SDNController`](SDNController.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/controllers.ts:162](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/controllers.ts#L162)

Lists native desired/running/pending controllers, without creating handles for each row.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
