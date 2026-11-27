# Class: SDNVNet

Defined in: [src/resources/sdn/vnets.ts:145](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L145)

Lazy cluster VNet handle; zone node restrictions control deployment placement.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/vnets.ts:170](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L170)

Native VNet ID.

## Accessors

### addresses

#### Get Signature

> **get** **addresses**(): [`SDNAddresses`](SDNAddresses.md)

Defined in: [src/resources/sdn/vnets.ts:157](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L157)

Explicit native IP/MAC assignment operations; no implicit reservations.

##### Returns

[`SDNAddresses`](SDNAddresses.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/sdn/vnets.ts:148](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L148)

Lazy native VNet forwarding firewall; effectiveness depends on native nftables/backend support.

##### Returns

[`Firewall`](Firewall.md)

***

### subnets

#### Get Signature

> **get** **subnets**(): [`SDNSubnets`](SDNSubnets.md)

Defined in: [src/resources/sdn/vnets.ts:162](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L162)

Native subnet collection, lazily constructed without requests.

##### Returns

[`SDNSubnets`](SDNSubnets.md)

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/vnets.ts:175](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L175)

Reads native configuration and pending metadata without changing it.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/vnets.ts:213](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L213)

Explicitly stages VNet deletion; no apply or guest NIC cleanup is automatic.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/vnets.ts:185](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/vnets.ts#L185)

Stages partial fields with optional native digest. Tag validation reads current zone only when needed.

#### Parameters

##### config

`Partial`\<`Omit`\<[`VNetConfiguration`](../interfaces/VNetConfiguration.md), `"id"`\>\>

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
