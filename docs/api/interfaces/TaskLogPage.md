# Interface: TaskLogPage

Defined in: [src/tasks/types.ts:59](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L59)

Bounded native log page.

## Properties

### lines

> **lines**: readonly [`TaskLogLine`](TaskLogLine.md)[]

Defined in: [src/tasks/types.ts:61](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L61)

Native lines excluding the upstream empty/unreadable-file placeholders.

***

### nextOffset

> **nextOffset**: `number`

Defined in: [src/tasks/types.ts:63](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L63)

Zero-based offset for the next request.

***

### total

> **total**: `number` \| `undefined`

Defined in: [src/tasks/types.ts:65](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L65)

Native total, when the transport preserves response envelope metadata.

***

### unavailable

> **unavailable**: `boolean`

Defined in: [src/tasks/types.ts:67](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L67)

Whether native log content is unavailable rather than simply empty.
