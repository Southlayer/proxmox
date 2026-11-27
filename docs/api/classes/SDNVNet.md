# Class: SDNVNet

Defined in: [src/resources/sdn/vnets.ts:143](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L143)

Lazy cluster VNet handle; zone node restrictions control deployment placement.

## Constructors

### Constructor

> **new SDNVNet**(`scope`, `id`): `SDNVNet`

Defined in: [src/resources/sdn/vnets.ts:164](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L164)

Retains local identity without querying zone or node placement.

#### Parameters

##### scope

`NetworkScope`

##### id

`string`

Native VNet ID.

#### Returns

`SDNVNet`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/vnets.ts:166](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L166)

Native VNet ID.

## Accessors

### addresses

#### Get Signature

> **get** **addresses**(): [`SDNAddresses`](SDNAddresses.md)

Defined in: [src/resources/sdn/vnets.ts:155](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L155)

Explicit native IP/MAC assignment operations; no implicit reservations.

##### Returns

[`SDNAddresses`](SDNAddresses.md)

---

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/sdn/vnets.ts:146](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L146)

Lazy native VNet forwarding firewall; effectiveness depends on native nftables/backend support.

##### Returns

[`Firewall`](Firewall.md)

---

### subnets

#### Get Signature

> **get** **subnets**(): [`SDNSubnets`](SDNSubnets.md)

Defined in: [src/resources/sdn/vnets.ts:160](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L160)

Native subnet collection, lazily constructed without requests.

##### Returns

[`SDNSubnets`](SDNSubnets.md)

## Methods

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/vnets.ts:171](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L171)

Reads native configuration and pending metadata without changing it.

#### Parameters

##### options?

[`SDNReadOptions`](../interfaces/SDNReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

---

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/vnets.ts:209](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L209)

Explicitly stages VNet deletion; no apply or guest NIC cleanup is automatic.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/vnets.ts:181](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/vnets.ts#L181)

Stages partial fields with optional native digest. Tag validation reads current zone only when needed.

#### Parameters

##### config

`Partial`\<`Omit`\<[`VNetConfiguration`](../interfaces/VNetConfiguration.md), `"id"`\>\>

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
