# Interface: CephCapacity

Defined in: [src/resources/ceph/types.ts:2](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L2)

Source-reported Ceph capacity in bytes, without guarantees about usable replicated capacity.

## Properties

### availableBytes?

> `optional` **availableBytes?**: `number`

Defined in: [src/resources/ceph/types.ts:5](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L5)

Native bytes_avail, absent if not reported.

***

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/resources/ceph/types.ts:3](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L3)

Native bytes_total.

***

### usedBytes?

> `optional` **usedBytes?**: `number`

Defined in: [src/resources/ceph/types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L4)

Native bytes_used.
