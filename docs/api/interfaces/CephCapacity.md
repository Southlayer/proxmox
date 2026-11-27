# Interface: CephCapacity

Defined in: [src/resources/ceph/types.ts:2](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L2)

Source-reported Ceph capacity in bytes, without guarantees about usable replicated capacity.

## Properties

### availableBytes?

> `optional` **availableBytes?**: `number`

Defined in: [src/resources/ceph/types.ts:5](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L5)

Native bytes_avail, absent if not reported.

---

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/resources/ceph/types.ts:3](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L3)

Native bytes_total.

---

### usedBytes?

> `optional` **usedBytes?**: `number`

Defined in: [src/resources/ceph/types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/types.ts#L4)

Native bytes_used.
