# Interface: GuestAgentConfig

Defined in: [src/resources/qemu/builder.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L38)

Verified guest agent configuration; enabling it never installs software in the guest.

## Properties

### enabled

> **enabled**: `boolean`

Defined in: [src/resources/qemu/builder.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L40)

Enables host/guest QGA communication.

***

### freeze-fs?

> `optional` **freeze-fs?**: `boolean`

Defined in: [src/resources/qemu/builder.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L46)

Explicit filesystem freeze policy; availability differs on older PVE schemas.

***

### fstrim\_cloned\_disks?

> `optional` **fstrim\_cloned\_disks?**: `boolean`

Defined in: [src/resources/qemu/builder.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L44)

Trim cloned/moved disks through QGA.

***

### type?

> `optional` **type?**: `"virtio"` \| `"isa"`

Defined in: [src/resources/qemu/builder.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L42)

Agent transport, usually virtio.
