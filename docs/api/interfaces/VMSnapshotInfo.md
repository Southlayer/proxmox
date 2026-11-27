# Interface: VMSnapshotInfo

Defined in: [src/resources/qemu/snapshots.ts:18](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L18)

Native snapshot listing; current is a pseudo-entry, never a mutable snapshot handle.

## Properties

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/qemu/snapshots.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L22)

Native description.

---

### name

> **name**: `string`

Defined in: [src/resources/qemu/snapshots.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L20)

Snapshot name or current pseudo-entry.

---

### parent?

> `optional` **parent?**: `string`

Defined in: [src/resources/qemu/snapshots.ts:26](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L26)

Parent in the native snapshot tree.

---

### snaptime?

> `optional` **snaptime?**: `number`

Defined in: [src/resources/qemu/snapshots.ts:24](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L24)

Creation Unix timestamp in seconds, if available.

---

### vmstate?

> `optional` **vmstate?**: `boolean`

Defined in: [src/resources/qemu/snapshots.ts:28](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L28)

Whether RAM state is included.
