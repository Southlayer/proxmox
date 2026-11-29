# Interface: CapacitySnapshot

Defined in: [src/resources/placement/types.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L56)

Provider snapshot boundary; supports partial/unreachable nodes without combining their capacities.

## Properties

### nodes

> **nodes**: readonly [`NodeCapacity`](NodeCapacity.md)[]

Defined in: [src/resources/placement/types.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L57)

Independent node observations.

***

### warnings?

> `optional` **warnings?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L58)

Safe collection warnings.
