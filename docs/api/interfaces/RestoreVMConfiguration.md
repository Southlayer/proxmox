# Interface: RestoreVMConfiguration

Defined in: [src/resources/qemu/restore.ts:12](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/restore.ts#L12)

Explicit native QEMU restoration; no VM start, live restore or implicit overwrite.

## Properties

### archive

> **archive**: `string`

Defined in: [src/resources/qemu/restore.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/restore.ts#L14)

Qualified backup storage volume ID, not a local SDK-host path or stdin.

---

### bandwidthKiB?

> `optional` **bandwidthKiB?**: `number`

Defined in: [src/resources/qemu/restore.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/restore.ts#L19)

Native I/O restore bandwidth limit, KiB/s; zero uses native unlimited semantics.

---

### overwrite?

> `optional` **overwrite?**: `boolean`

Defined in: [src/resources/qemu/restore.ts:16](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/restore.ts#L16)

Explicitly allow overwriting an existing guest. Destructive; default false.

---

### pool?

> `optional` **pool?**: `string`

Defined in: [src/resources/qemu/restore.ts:18](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/restore.ts#L18)

Optional native resource pool.

---

### storage?

> `optional` **storage?**: `string`

Defined in: [src/resources/qemu/restore.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/restore.ts#L15)

Compatible target storage, if overriding the native restore placement.

---

### unique?

> `optional` **unique?**: `boolean`

Defined in: [src/resources/qemu/restore.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/restore.ts#L17)

Request native unique MAC/guest identity behavior.

---

### vmid

> **vmid**: `number`

Defined in: [src/resources/qemu/restore.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/restore.ts#L13)

Explicit target VMID; allocation races remain application-owned.
