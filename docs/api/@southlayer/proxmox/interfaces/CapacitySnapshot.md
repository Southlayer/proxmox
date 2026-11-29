# Interface: CapacitySnapshot

Defined in: [src/resources/placement/types.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L59)

Provider snapshot boundary; supports partial/unreachable nodes without combining their capacities.

## Extended by

- [`PveCapacitySnapshot`](../placement/interfaces/PveCapacitySnapshot.md)

## Properties

### guestResources?

> `optional` **guestResources?**: readonly [`ClusterResource`](ClusterResource.md)[]

Defined in: [src/resources/placement/types.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L60)

Optional existing native guest discovery evidence, reusable by Fleet metrics without another request.

***

### nodes

> **nodes**: readonly [`NodeCapacity`](NodeCapacity.md)[]

Defined in: [src/resources/placement/types.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L61)

Independent node observations.

***

### warnings?

> `optional` **warnings?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L62)

Safe collection warnings.
