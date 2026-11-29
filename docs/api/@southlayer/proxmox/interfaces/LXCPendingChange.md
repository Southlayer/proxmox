# Interface: LXCPendingChange

Defined in: [src/resources/lxc/config-resource.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L29)

Native pending-change evidence; values may have endpoint-specific native types.

## Properties

### delete?

> `optional` **delete?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L33)

Native pending-delete code (0, 1 or 2).

***

### key

> **key**: `string`

Defined in: [src/resources/lxc/config-resource.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L30)

Native option name.

***

### pending?

> `optional` **pending?**: `unknown`

Defined in: [src/resources/lxc/config-resource.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L32)

Desired pending value, if available.

***

### value?

> `optional` **value?**: `unknown`

Defined in: [src/resources/lxc/config-resource.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L31)

Current native value, if available.
