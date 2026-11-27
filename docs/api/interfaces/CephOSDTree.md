# Interface: CephOSDTree

Defined in: [src/resources/ceph/osd-types.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L32)

Native topology and flat typed OSD evidence from one request, with no automatic cache.

## Properties

### flags?

> `optional` **flags?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L37)

Native comma-separated set flags when reported; absent is not rewritten into an empty state.

---

### osds

> **osds**: readonly [`CephOSDInfo`](CephOSDInfo.md)[]

Defined in: [src/resources/ceph/osd-types.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L36)

Typed OSD leaves collected with bounded iterative traversal.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:39](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L39)

Complete native topology response.

---

### root

> **root**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L33)

Native CRUSH root/buckets/children, retained without a speculative map parser.
