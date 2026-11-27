# Class: SDNZones

Defined in: [src/resources/sdn/zones.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L21)

Cluster zone discovery and pending configuration; never automatically applies changes.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/zones.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L41)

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

Defined in: [src/resources/sdn/zones.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L37)

Creates a lazy zone handle, without testing remote existence.

#### Parameters

##### id

`string`

#### Returns

[`SDNZone`](SDNZone.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/zones.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/zones.ts#L27)

Lists desired/running/pending zones; native ACL filtering and array limits apply.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
