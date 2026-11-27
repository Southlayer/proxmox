# Interface: CephOSDDeleteOptions

Defined in: [src/resources/ceph/osd-types.ts:72](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L72)

Destructive OSD removal, separate from marking out or stopping its daemon.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### cleanup?

> `optional` **cleanup?**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:74](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L74)

Explicitly allow native LV/device cleanup; default false preserves underlying LVs for inspection.

***

### destroy

> **destroy**: `true`

Defined in: [src/resources/ceph/osd-types.ts:73](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L73)

Acknowledge irreversible OSD removal and possible data loss.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
