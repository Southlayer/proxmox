# Interface: StartupConfig

Defined in: [src/resources/qemu/builder.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L29)

Native startup/shutdown sequencing; seconds, not milliseconds.

## Properties

### down?

> `optional` **down?**: `number`

Defined in: [src/resources/qemu/builder.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L35)

Maximum shutdown duration in seconds.

***

### order?

> `optional` **order?**: `number`

Defined in: [src/resources/qemu/builder.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L31)

Nonnegative relative startup order.

***

### up?

> `optional` **up?**: `number`

Defined in: [src/resources/qemu/builder.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/builder.ts#L33)

Delay in seconds after starting before proceeding to the next guest.
