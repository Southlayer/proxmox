# Interface: FirewallIPSetEntry

Defined in: [src/resources/firewall/ipsets.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L20)

Native IP-set entry with optional exclusion and digest metadata.

## Properties

### cidr

> **cidr**: `string`

Defined in: [src/resources/firewall/ipsets.ts:22](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L22)

Native address/network or alias identity.

***

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/firewall/ipsets.ts:26](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L26)

One-line comment, when reported.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/firewall/ipsets.ts:28](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L28)

Native list digest, when reported.

***

### nomatch?

> `optional` **nomatch?**: `boolean`

Defined in: [src/resources/firewall/ipsets.ts:24](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L24)

Explicit exclusion, if reported by the native backend.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/firewall/ipsets.ts:30](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/ipsets.ts#L30)

Complete native fields.
