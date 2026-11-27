# Interface: StartupConfig

Defined in: [src/resources/qemu/builder.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/builder.ts#L20)

Native startup/shutdown sequencing; seconds, not milliseconds.

## Properties

### down?

> `optional` **down?**: `number`

Defined in: [src/resources/qemu/builder.ts:26](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/builder.ts#L26)

Maximum shutdown duration in seconds.

***

### order?

> `optional` **order?**: `number`

Defined in: [src/resources/qemu/builder.ts:22](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/builder.ts#L22)

Nonnegative relative startup order.

***

### up?

> `optional` **up?**: `number`

Defined in: [src/resources/qemu/builder.ts:24](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/builder.ts#L24)

Delay in seconds after starting before proceeding to the next guest.
