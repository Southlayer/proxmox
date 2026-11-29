# Interface: PrefixPolicyEntry

Defined in: [src/resources/sdn/routing.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L18)

Native prefix-list item, without inventing a route execution engine.

## Properties

### action

> **action**: `"permit"` \| `"deny"`

Defined in: [src/resources/sdn/routing.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L19)

Permit or deny the prefix.

***

### ge?

> `optional` **ge?**: `number`

Defined in: [src/resources/sdn/routing.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L22)

Minimum matching prefix length.

***

### le?

> `optional` **le?**: `number`

Defined in: [src/resources/sdn/routing.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L21)

Maximum matching prefix length.

***

### prefix

> **prefix**: `string`

Defined in: [src/resources/sdn/routing.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L20)

IPv4/IPv6 native prefix.

***

### seq?

> `optional` **seq?**: `number`

Defined in: [src/resources/sdn/routing.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L23)

Native sequence, 1–4294967295.
