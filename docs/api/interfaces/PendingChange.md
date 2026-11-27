# Interface: PendingChange

Defined in: [src/resources/qemu/types.ts:125](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L125)

Both active and pending values returned by the native pending endpoint.

## Properties

### delete?

> `optional` **delete?**: `number`

Defined in: [src/resources/qemu/types.ts:133](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L133)

Native deletion flag: zero, requested (1), or forced (2).

***

### key

> **key**: `string`

Defined in: [src/resources/qemu/types.ts:127](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L127)

Configuration field name.

***

### pending?

> `optional` **pending?**: `unknown`

Defined in: [src/resources/qemu/types.ts:131](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L131)

Proposed native value; absence differs from zero/false.

***

### value?

> `optional` **value?**: `unknown`

Defined in: [src/resources/qemu/types.ts:129](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L129)

Current native value, whose runtime representation may be numeric or textual.
