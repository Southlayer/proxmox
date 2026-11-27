# Interface: CephPlacementGroups

Defined in: [src/resources/ceph/types.ts:39](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L39)

Native placement-group state counts; no aggregate recovery percentage is invented.

## Properties

### count?

> `optional` **count?**: `number`

Defined in: [src/resources/ceph/types.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L40)

Native total PG count.

***

### pools?

> `optional` **pools?**: `number`

Defined in: [src/resources/ceph/types.ts:41](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L41)

Native pool count.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/types.ts:44](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L44)

Complete native PG map, including future counters.

***

### states?

> `optional` **states?**: readonly [`CephPGState`](CephPGState.md)[]

Defined in: [src/resources/ceph/types.ts:42](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/types.ts#L42)

Native named PG states and their counts.
