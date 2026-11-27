# Class: VMDisks

Defined in: [src/resources/qemu/disks.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L52)

Inert VM disk collection; slot handles contain no remote state/cache.

## Methods

### get()

> **get**(`id`): [`VMDisk`](VMDisk.md)

Defined in: [src/resources/qemu/disks.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L58)

Creates an attached or unused disk handle without I/O.

#### Parameters

##### id

[`ManagedDiskId`](../type-aliases/ManagedDiskId.md)

#### Returns

[`VMDisk`](VMDisk.md)
