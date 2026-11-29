# Interface: TopologyNode

Defined in: [src/resources/topology/index.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L5)

Stable graph vertex; custom types allow verified additional native inventories.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/topology/index.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L8)

Independent cluster identity.

***

### data?

> `optional` **data?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/topology/index.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L11)

Safe caller-selected observations; do not attach credentials.

***

### id

> **id**: `string`

Defined in: [src/resources/topology/index.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L6)

Cluster-qualified stable graph identity.

***

### resource

> **resource**: `string`

Defined in: [src/resources/topology/index.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L9)

Resource identifier within cluster.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/topology/index.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L10)

Wall-clock observation milliseconds.

***

### type

> **type**: `string`

Defined in: [src/resources/topology/index.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L7)

Native or application resource type.
