# Interface: SecurityGroupInfo

Defined in: [src/resources/firewall/groups.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L16)

Native shared datacenter security group metadata.

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/firewall/groups.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L20)

One-line description, if reported.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/firewall/groups.ts:22](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L22)

Native group-list digest when reported.

***

### name

> **name**: `string`

Defined in: [src/resources/firewall/groups.ts:18](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L18)

Native shared group name.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/firewall/groups.ts:24](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/groups.ts#L24)

All native fields.
