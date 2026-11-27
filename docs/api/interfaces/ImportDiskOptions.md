# Interface: ImportDiskOptions

Defined in: [src/resources/qemu/disks.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L38)

Remote import source, not an SDK host upload or filesystem read.

## Properties

### format?

> `optional` **format?**: `"raw"` \| `"qcow2"` \| `"vmdk"`

Defined in: [src/resources/qemu/disks.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L44)

Storage-dependent image format.

---

### source

> **source**: `string`

Defined in: [src/resources/qemu/disks.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L42)

Existing remote volume ID or trusted absolute path on the PVE node.

---

### storage

> **storage**: `string`

Defined in: [src/resources/qemu/disks.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L40)

Destination storage ID.
