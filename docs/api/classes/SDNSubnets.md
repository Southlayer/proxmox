# Class: SDNSubnets

Defined in: [src/resources/sdn/subnets.ts:134](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/subnets.ts#L134)

VNet-scoped subnet configurations; native identity remains zone/CIDR based.

## Constructors

### Constructor

> **new SDNSubnets**(`scope`, `vnet`): `SDNSubnets`

Defined in: [src/resources/sdn/subnets.ts:136](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/subnets.ts#L136)

Retains validated VNet identity without querying it.

#### Parameters

##### scope

`NetworkScope`

##### vnet

`string`

#### Returns

`SDNSubnets`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/subnets.ts:157](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/subnets.ts#L157)

Explicitly stages one subnet. Native routing/IPAM overlap restrictions remain authoritative.

#### Parameters

##### config

[`SubnetConfiguration`](../interfaces/SubnetConfiguration.md)

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### get()

> **get**(`id`): [`SDNSubnet`](SDNSubnet.md)

Defined in: [src/resources/sdn/subnets.ts:153](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/subnets.ts#L153)

Restores a handle from a stored native zone-address-prefix ID, without a request.

#### Parameters

##### id

`string`

#### Returns

[`SDNSubnet`](SDNSubnet.md)

---

### list()

> **list**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>

Defined in: [src/resources/sdn/subnets.ts:143](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/subnets.ts#L143)

Lists selected native subnet view; no fabricated pagination or reservations.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)[]\>
