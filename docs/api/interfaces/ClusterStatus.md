# Interface: ClusterStatus

Defined in: [src/resources/cluster/types.ts:11](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L11)

Cluster or member entry, including standalone-node responses.

## Properties

### id

> **id**: `string`

Defined in: [src/resources/cluster/types.ts:15](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L15)

Native resource identifier.

***

### local?

> `optional` **local?**: `boolean`

Defined in: [src/resources/cluster/types.ts:23](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L23)

Whether this is the responding node.

***

### name

> **name**: `string`

Defined in: [src/resources/cluster/types.ts:17](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L17)

Cluster or node name.

***

### nodes?

> `optional` **nodes?**: `number`

Defined in: [src/resources/cluster/types.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L25)

Member count including offline nodes.

***

### online?

> `optional` **online?**: `boolean`

Defined in: [src/resources/cluster/types.ts:21](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L21)

Member online flag; absent on cluster entries.

***

### quorate?

> `optional` **quorate?**: `boolean`

Defined in: [src/resources/cluster/types.ts:19](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L19)

Majority available; absent on node entries.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/cluster/types.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L29)

Additional native fields, without fabricated defaults.

***

### type

> **type**: `"node"` \| `"cluster"`

Defined in: [src/resources/cluster/types.ts:13](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L13)

Native status entry discriminator.

***

### version?

> `optional` **version?**: `number`

Defined in: [src/resources/cluster/types.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/types.ts#L27)

Corosync configuration version, not PVE release.
