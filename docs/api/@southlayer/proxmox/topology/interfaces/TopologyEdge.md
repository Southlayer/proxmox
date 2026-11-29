# Interface: TopologyEdge

Defined in: [src/resources/topology/index.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L16)

Direction points from a resource to an observed dependency.

## Properties

### from

> **from**: `string`

Defined in: [src/resources/topology/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L17)

Dependent vertex.

***

### provenance

> **provenance**: `"observed"` \| `"inferred"`

Defined in: [src/resources/topology/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L20)

Observed or explicitly inferred evidence.

***

### timestamp

> **timestamp**: `number`

Defined in: [src/resources/topology/index.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L22)

Wall-clock observation milliseconds.

***

### to

> **to**: `string`

Defined in: [src/resources/topology/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L18)

Dependency vertex.

***

### type

> **type**: `string`

Defined in: [src/resources/topology/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/topology/index.ts#L19)

Native relationship semantics.
