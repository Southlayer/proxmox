# Interface: GuestAgentConfig

Defined in: [src/resources/qemu/builder.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L29)

Verified guest agent configuration; enabling it never installs software in the guest.

## Properties

### enabled

> **enabled**: `boolean`

Defined in: [src/resources/qemu/builder.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L31)

Enables host/guest QGA communication.

---

### freeze-fs?

> `optional` **freeze-fs?**: `boolean`

Defined in: [src/resources/qemu/builder.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L37)

Explicit filesystem freeze policy; availability differs on older PVE schemas.

---

### fstrim\_cloned\_disks?

> `optional` **fstrim\_cloned\_disks?**: `boolean`

Defined in: [src/resources/qemu/builder.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L35)

Trim cloned/moved disks through QGA.

---

### type?

> `optional` **type?**: `"virtio"` \| `"isa"`

Defined in: [src/resources/qemu/builder.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/builder.ts#L33)

Agent transport, usually virtio.
