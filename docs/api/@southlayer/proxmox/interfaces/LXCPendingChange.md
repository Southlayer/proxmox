# Interface: LXCPendingChange

Defined in: [src/resources/lxc/config-resource.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L35)

Native pending-change evidence; values may have endpoint-specific native types.

## Properties

### delete?

> `optional` **delete?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L39)

Native pending-delete code (0, 1 or 2).

***

### key

> **key**: `string`

Defined in: [src/resources/lxc/config-resource.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L36)

Native option name.

***

### pending?

> `optional` **pending?**: `unknown`

Defined in: [src/resources/lxc/config-resource.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L38)

Desired pending value, if available.

***

### value?

> `optional` **value?**: `unknown`

Defined in: [src/resources/lxc/config-resource.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L37)

Current native value, if available.
