# Interface: PrefixPolicyEntry

Defined in: [src/resources/sdn/routing.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L22)

Native prefix-list item, without inventing a route execution engine.

## Properties

### action

> **action**: `"permit"` \| `"deny"`

Defined in: [src/resources/sdn/routing.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L23)

Permit or deny the prefix.

***

### ge?

> `optional` **ge?**: `number`

Defined in: [src/resources/sdn/routing.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L26)

Minimum matching prefix length.

***

### le?

> `optional` **le?**: `number`

Defined in: [src/resources/sdn/routing.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L25)

Maximum matching prefix length.

***

### prefix

> **prefix**: `string`

Defined in: [src/resources/sdn/routing.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L24)

IPv4/IPv6 native prefix.

***

### seq?

> `optional` **seq?**: `number`

Defined in: [src/resources/sdn/routing.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L27)

Native sequence, 1–4294967295.
