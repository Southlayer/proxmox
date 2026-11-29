# Interface: TokenConfig

Defined in: [src/resources/access/types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L21)

API token metadata; secret generation is distinct from ACL assignment.

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/access/types.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L24)

Description.

***

### expire?

> `optional` **expire?**: `number`

Defined in: [src/resources/access/types.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L22)

Expiry in Unix seconds; zero follows native token-lifetime policy.

***

### privsep?

> `optional` **privsep?**: `boolean`

Defined in: [src/resources/access/types.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/types.ts#L23)

Privilege separation; defaults to true on creation.
