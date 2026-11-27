# Class: SDNIPAM

Defined in: [src/resources/sdn/ipam.ts:190](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L190)

One native backend handle, preserving server-side allocation/concurrency semantics.

## Constructors

### Constructor

> **new SDNIPAM**(`scope`, `id`): `SDNIPAM`

Defined in: [src/resources/sdn/ipam.ts:192](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L192)

Validates local identity, without connecting to the backend.

#### Parameters

##### scope

`NetworkScope`

##### id

`string`

Native IPAM backend ID.

#### Returns

`SDNIPAM`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/resources/sdn/ipam.ts:194](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L194)

Native IPAM backend ID.

## Methods

### allocations()

> **allocations**(`options?`): `Promise`\<[`IPAMAllocation`](../interfaces/IPAMAllocation.md)[]\>

Defined in: [src/resources/sdn/ipam.ts:207](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L207)

Lists built-in PVE DHCP-zone allocations only; external backends have no verified status API.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`IPAMAllocation`](../interfaces/IPAMAllocation.md)[]\>

---

### config()

> **config**(`options?`): `Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

Defined in: [src/resources/sdn/ipam.ts:199](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L199)

Reads native configuration; raw may contain sensitive backend data.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`SDNRecord`](../interfaces/SDNRecord.md)\>

---

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:231](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L231)

Explicitly removes backend configuration; native reference checks remain authoritative.

#### Parameters

##### options?

[`SDNMutationOptions`](../interfaces/SDNMutationOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/sdn/ipam.ts:218](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/sdn/ipam.ts#L218)

Updates verified backend fields with optional digest; never retries or logs backend credentials.

#### Parameters

##### config

[`IPAMSettings`](../type-aliases/IPAMSettings.md)

##### options?

[`SDNWriteOptions`](../interfaces/SDNWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
