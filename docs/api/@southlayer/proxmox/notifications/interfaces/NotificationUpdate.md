# Interface: NotificationUpdate

Defined in: [src/resources/notifications/types.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L47)

Explicit optimistic concurrency and optional-field deletion controls.

## Properties

### delete?

> `optional` **delete?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L49)

Optional fields to remove, serialized as repeated native array keys.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/notifications/types.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L48)

Native SHA-1 config digest; stale writes fail natively.
