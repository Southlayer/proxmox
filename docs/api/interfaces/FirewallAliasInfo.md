# Interface: FirewallAliasInfo

Defined in: [src/resources/firewall/aliases.ts:19](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L19)

Native reusable network alias; identities and shared references remain native.

## Properties

### cidr

> **cidr**: `string`

Defined in: [src/resources/firewall/aliases.ts:23](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L23)

Native IP or network CIDR.

***

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/firewall/aliases.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L25)

Administrative comment, if reported.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/firewall/aliases.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L27)

Native list digest, if included.

***

### name

> **name**: `string`

Defined in: [src/resources/firewall/aliases.ts:21](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L21)

Alias name, normalized by native configuration where appropriate.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/firewall/aliases.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L29)

Complete native fields.
