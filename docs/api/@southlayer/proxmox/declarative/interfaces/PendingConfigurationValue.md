# Interface: PendingConfigurationValue

Defined in: [src/resources/declarative/views.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L12)

Native current/pending evidence independent of QEMU/LXC response wrappers.

## Properties

### delete?

> `optional` **delete?**: `number`

Defined in: [src/resources/declarative/views.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L16)

Native graceful/force pending-delete code 1/2.

***

### key

> **key**: `string`

Defined in: [src/resources/declarative/views.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L13)

Native configuration key.

***

### pending?

> `optional` **pending?**: `unknown`

Defined in: [src/resources/declarative/views.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L15)

Explicit desired pending value.

***

### value?

> `optional` **value?**: `unknown`

Defined in: [src/resources/declarative/views.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/declarative/views.ts#L14)

Current value, if present.
