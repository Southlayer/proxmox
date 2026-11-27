# Interface: DiskEntry

Defined in: [src/resources/qemu/device-types.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/device-types.ts#L43)

A disk slot and configuration, defensively serialized on assignment.

## Properties

### config

> **config**: [`DiskDefinition`](../type-aliases/DiskDefinition.md)

Defined in: [src/resources/qemu/device-types.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/device-types.ts#L47)

Allocation or existing volume properties.

***

### id

> **id**: `` `scsi${number}` `` \| `` `sata${number}` `` \| `` `ide${number}` `` \| `` `virtio${number}` ``

Defined in: [src/resources/qemu/device-types.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/device-types.ts#L45)

Validated bus/index identifier.
