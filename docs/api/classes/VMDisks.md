# Class: VMDisks

Defined in: [src/resources/qemu/disks.ts:52](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/disks.ts#L52)

Inert VM disk collection; slot handles contain no remote state/cache.

## Constructors

### Constructor

> **new VMDisks**(`scope`): `VMDisks`

Defined in: [src/resources/qemu/disks.ts:54](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/disks.ts#L54)

Creates a local scope without enumerating storage or guest devices.

#### Parameters

##### scope

`VmScope`

#### Returns

`VMDisks`

## Methods

### get()

> **get**(`id`): [`VMDisk`](VMDisk.md)

Defined in: [src/resources/qemu/disks.ts:56](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/disks.ts#L56)

Creates an attached or unused disk handle without I/O.

#### Parameters

##### id

[`ManagedDiskId`](../type-aliases/ManagedDiskId.md)

#### Returns

[`VMDisk`](VMDisk.md)
