# Class: SDNSubnets

Defined in: [src/resources/sdn/subnets.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L134)

VNet-scoped subnet configurations; native identity remains zone/CIDR based.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/subnets.ts:159](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L159)

Explicitly stages one subnet. Native routing/IPAM overlap restrictions remain authoritative.

#### Parameters

##### config

[`SubnetConfiguration`](../interfaces/SubnetConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`id`): [`SDNSubnet`](SDNSubnet.md)

Defined in: [src/resources/sdn/subnets.ts:155](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L155)

Restores a handle from a stored native zone-address-prefix ID, without a request.

#### Parameters

##### id

`string`

#### Returns

[`SDNSubnet`](SDNSubnet.md)

***

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/subnets.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L145)

Lists selected native subnet view; no fabricated pagination or reservations.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
