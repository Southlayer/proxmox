# Interface: CPUConfig

Defined in: [src/resources/qemu/builder.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L11)

Structured CPU topology; CPU model support depends on node hardware and installed QEMU.

## Properties

### cores

> **cores**: `number`

Defined in: [src/resources/qemu/builder.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L13)

Cores per socket, at least one.

***

### sockets?

> `optional` **sockets?**: `number`

Defined in: [src/resources/qemu/builder.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L15)

Socket count; defaults to one in the builder.

***

### type?

> `optional` **type?**: `string`

Defined in: [src/resources/qemu/builder.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L17)

Native CPU model/property string, such as host or x86-64-v2-AES.
