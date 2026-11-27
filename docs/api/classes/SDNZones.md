# Class: SDNZones

Defined in: [src/resources/sdn/zones.ts:21](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zones.ts#L21)

Cluster zone discovery and pending configuration; never automatically applies changes.

## Constructors

### Constructor

> **new SDNZones**(`scope`): `SDNZones`

Defined in: [src/resources/sdn/zones.ts:23](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zones.ts#L23)

Retains client scope without opening connections.

#### Parameters

##### scope

`NetworkScope`

#### Returns

`SDNZones`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/zones.ts:39](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zones.ts#L39)

Stages a verified zone definition; never applies cluster configuration.

#### Parameters

##### config

[`ZoneConfiguration`](../type-aliases/ZoneConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`id`): [`SDNZone`](SDNZone.md)

Defined in: [src/resources/sdn/zones.ts:35](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zones.ts#L35)

Creates a lazy zone handle, without testing remote existence.

#### Parameters

##### id

`string`

#### Returns

[`SDNZone`](SDNZone.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/zones.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zones.ts#L25)

Lists desired/running/pending zones; native ACL filtering and array limits apply.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
