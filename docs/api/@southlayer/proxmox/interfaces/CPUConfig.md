# Interface: CPUConfig

Defined in: [src/resources/qemu/builder.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L20)

Structured CPU topology; CPU model support depends on node hardware and installed QEMU.

## Properties

### cores

> **cores**: `number`

Defined in: [src/resources/qemu/builder.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L22)

Cores per socket, at least one.

***

### sockets?

> `optional` **sockets?**: `number`

Defined in: [src/resources/qemu/builder.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L24)

Socket count; defaults to one in the builder.

***

### type?

> `optional` **type?**: `string`

Defined in: [src/resources/qemu/builder.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L26)

Native CPU model/property string, such as host or x86-64-v2-AES.
