# Class: SDNSubnet

Defined in: [src/resources/sdn/subnets.ts:173](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L173)

Lazy subnet handle, including native digest-protected configuration changes.

## Constructors

### Constructor

> **new SDNSubnet**(`scope`, `vnet`, `id`): `SDNSubnet`

Defined in: [src/resources/sdn/subnets.ts:175](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L175)

Keeps local identity; does not reserve addresses or prove remote existence.

#### Parameters

##### scope

`NetworkScope`

##### vnet

`string`

##### id

`string`

Native stored zone-address-prefix identity from list().

#### Returns

`SDNSubnet`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/subnets.ts:178](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L178)

Native stored zone-address-prefix identity from list().

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/subnets.ts:184](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L184)

Reads desired/running/pending subnet data.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/subnets.ts:218](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L218)

Explicitly stages subnet removal; backend allocation effects are native and require coordination.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/subnets.ts:194](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L194)

Updates a subnet with its CIDR supplied for local family/membership validation; CIDR is not rewritten.

#### Parameters

##### config

[`SubnetConfiguration`](../interfaces/SubnetConfiguration.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
