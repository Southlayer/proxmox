# Class: SDNIPAM

Defined in: [src/resources/sdn/ipam.ts:192](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L192)

One native backend handle, preserving server-side allocation/concurrency semantics.

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/ipam.ts:198](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L198)

Native IPAM backend ID.

## Methods

### allocations()

> **allocations**(`options?`): `Promise`\<[`IPAMAllocation`](../interfaces/IPAMAllocation.md)[]\>

Defined in: [src/resources/sdn/ipam.ts:211](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L211)

Lists built-in PVE DHCP-zone allocations only; external backends have no verified status API.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`IPAMAllocation`](../interfaces/IPAMAllocation.md)[]\>

***

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/ipam.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L203)

Reads native configuration; raw may contain sensitive backend data.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:235](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L235)

Explicitly removes backend configuration; native reference checks remain authoritative.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:222](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/ipam.ts#L222)

Updates verified backend fields with optional digest; never retries or logs backend credentials.

#### Parameters

##### config

[`IPAMSettings`](../type-aliases/IPAMSettings.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
