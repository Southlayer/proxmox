# Interface: PveCapacitySnapshot

Defined in: [src/resources/placement/provider.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/provider.ts#L14)

Native provider evidence reuses its single guest discovery request for Fleet observations.

## Extends

- [`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md)

## Properties

### guestResources

> **guestResources**: readonly [`ClusterResource`](../../interfaces/ClusterResource.md)[]

Defined in: [src/resources/placement/provider.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/provider.ts#L15)

ACL-visible guest records; counters retain individual guest-start epochs.

#### Overrides

[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md).[`guestResources`](../../interfaces/CapacitySnapshot.md#guestresources)

***

### nodes

> **nodes**: readonly [`NodeCapacity`](../../interfaces/NodeCapacity.md)[]

Defined in: [src/resources/placement/types.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L61)

Independent node observations.

#### Inherited from

[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md).[`nodes`](../../interfaces/CapacitySnapshot.md#nodes)

***

### warnings?

> `optional` **warnings?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L62)

Safe collection warnings.

#### Inherited from

[`CapacitySnapshot`](../../interfaces/CapacitySnapshot.md).[`warnings`](../../interfaces/CapacitySnapshot.md#warnings)
