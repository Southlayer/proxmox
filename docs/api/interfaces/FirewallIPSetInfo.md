# Interface: FirewallIPSetInfo

Defined in: [src/resources/firewall/ipsets.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L33)

Native IP-set metadata without creating a handle per discovered entry.

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/firewall/ipsets.ts:37](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L37)

Optional native comment.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/firewall/ipsets.ts:39](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L39)

Native list digest.

***

### name

> **name**: `string`

Defined in: [src/resources/firewall/ipsets.ts:35](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L35)

Native set name.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/firewall/ipsets.ts:41](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L41)

Complete native fields.
