# Function: resourceTopology()

> **resourceTopology**(`cluster`, `resources`, `timestamp?`): [`InfrastructureTopology`](../classes/InfrastructureTopology.md)

Defined in: [src/resources/topology/index.ts:113](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L113)

Constructs only relationships established by native aggregate resource node placement.

## Parameters

### cluster

`string`

### resources

readonly [`ClusterResource`](../../interfaces/ClusterResource.md)[]

### timestamp?

`number` = `...`

## Returns

[`InfrastructureTopology`](../classes/InfrastructureTopology.md)
