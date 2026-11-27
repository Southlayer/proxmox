# Class: SDNVNets

Defined in: [src/resources/sdn/vnets.ts:108](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L108)

Cluster-wide VNet discovery and explicit pending configuration mutations.

## Constructors

### Constructor

> **new SDNVNets**(`scope`): `SDNVNets`

Defined in: [src/resources/sdn/vnets.ts:110](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L110)

Shares client access with no implicit discovery.

#### Parameters

##### scope

`NetworkScope`

#### Returns

`SDNVNets`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/vnets.ts:126](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L126)

Stages a VNet after validating its tag against the zone type; never applies changes.

#### Parameters

##### config

[`VNetConfiguration`](../interfaces/VNetConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### get()

> **get**(`id`): [`SDNVNet`](SDNVNet.md)

Defined in: [src/resources/sdn/vnets.ts:122](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L122)

Creates an inert cluster VNet handle.

#### Parameters

##### id

`string`

#### Returns

[`SDNVNet`](SDNVNet.md)

---

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/vnets.ts:112](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L112)

Lists native VNet arrays with no fabricated pagination.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
