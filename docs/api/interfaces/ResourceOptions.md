# Interface: ResourceOptions

Defined in: [src/resources/cluster/cluster.ts:66](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/cluster.ts#L66)

Native resource selection supported by GET /cluster/resources.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### type?

> `optional` **type?**: `"storage"` \| `"node"` \| `"vm"` \| `"sdn"`

Defined in: [src/resources/cluster/cluster.ts:68](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cluster/cluster.ts#L68)

Upstream resource category; vm includes both QEMU and LXC.
