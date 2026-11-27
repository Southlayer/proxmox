# Class: SDNVNets

Defined in: [src/resources/sdn/vnets.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L108)

Cluster-wide VNet discovery and explicit pending configuration mutations.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/vnets.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L128)

Stages a VNet after validating its tag against the zone type; never applies changes.

#### Parameters

##### config

[`VNetConfiguration`](../interfaces/VNetConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`id`): [`SDNVNet`](SDNVNet.md)

Defined in: [src/resources/sdn/vnets.ts:124](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L124)

Creates an inert cluster VNet handle.

#### Parameters

##### id

`string`

#### Returns

[`SDNVNet`](SDNVNet.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/vnets.ts:114](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L114)

Lists native VNet arrays with no fabricated pagination.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
