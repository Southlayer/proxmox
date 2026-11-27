# Class: SDNControllers

Defined in: [src/resources/sdn/controllers.ts:118](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/controllers.ts#L118)

Explicit cluster controller configuration, not a BGP/EVPN operational routing engine.

## Constructors

### Constructor

> **new SDNControllers**(`scope`): `SDNControllers`

Defined in: [src/resources/sdn/controllers.ts:120](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/controllers.ts#L120)

Retains shared scope without network activity.

#### Parameters

##### scope

`NetworkScope`

#### Returns

`SDNControllers`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/controllers.ts:136](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/controllers.ts#L136)

Stages a native controller; does not apply shared configuration.

#### Parameters

##### config

[`ControllerConfiguration`](../type-aliases/ControllerConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### get()

> **get**(`id`): [`SDNController`](SDNController.md)

Defined in: [src/resources/sdn/controllers.ts:132](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/controllers.ts#L132)

Returns an inert controller handle.

#### Parameters

##### id

`string`

#### Returns

[`SDNController`](SDNController.md)

---

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/controllers.ts:122](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/controllers.ts#L122)

Lists native desired/running/pending controllers, without creating handles for each row.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
