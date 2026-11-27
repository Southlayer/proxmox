# Interface: SDNRecord

Defined in: [src/resources/sdn/requests.ts:32](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L32)

Native configuration identity with unknown fields retained.

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/sdn/requests.ts:38](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L38)

Section digest, when available.

***

### id

> **id**: `string`

Defined in: [src/resources/sdn/requests.ts:34](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L34)

Native identifier.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/sdn/requests.ts:42](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L42)

Complete native fields, potentially containing sensitive backend credentials.

***

### state?

> `optional` **state?**: `string`

Defined in: [src/resources/sdn/requests.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L40)

Native pending lifecycle state, if reported.

***

### type?

> `optional` **type?**: `string`

Defined in: [src/resources/sdn/requests.ts:36](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/requests.ts#L36)

Native type, absent when the endpoint does not report it.
