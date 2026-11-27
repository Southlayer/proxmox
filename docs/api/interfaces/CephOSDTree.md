# Interface: CephOSDTree

Defined in: [src/resources/ceph/osd-types.ts:48](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L48)

Native topology and flat typed OSD evidence from one request, with no automatic cache.

## Properties

### flags?

> `optional` **flags?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:53](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L53)

Native comma-separated set flags when reported; absent is not rewritten into an empty state.

***

### osds

> **osds**: readonly [`CephOSDInfo`](CephOSDInfo.md)[]

Defined in: [src/resources/ceph/osd-types.ts:52](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L52)

Typed OSD leaves collected with bounded iterative traversal.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:55](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L55)

Complete native topology response.

***

### root

> **root**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:49](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L49)

Native CRUSH root/buckets/children, retained without a speculative map parser.
