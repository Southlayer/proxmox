# Class: SDNSubnet

Defined in: [src/resources/sdn/subnets.ts:175](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L175)

Lazy subnet handle, including native digest-protected configuration changes.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/subnets.ts:182](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L182)

Native stored zone-address-prefix identity from list().

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/subnets.ts:188](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L188)

Reads desired/running/pending subnet data.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/subnets.ts:222](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L222)

Explicitly stages subnet removal; backend allocation effects are native and require coordination.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/subnets.ts:198](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/subnets.ts#L198)

Updates a subnet with its CIDR supplied for local family/membership validation; CIDR is not rewritten.

#### Parameters

##### config

[`SubnetConfiguration`](../interfaces/SubnetConfiguration.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
