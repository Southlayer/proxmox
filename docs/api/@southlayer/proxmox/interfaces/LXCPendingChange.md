# Interface: LXCPendingChange

Defined in: [src/resources/lxc/config-resource.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L21)

Native pending-change evidence; values may have endpoint-specific native types.

## Properties

### delete?

> `optional` **delete?**: `number`

Defined in: [src/resources/lxc/config-resource.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L25)

Native pending-delete code (0, 1 or 2).

***

### key

> **key**: `string`

Defined in: [src/resources/lxc/config-resource.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L22)

Native option name.

***

### pending?

> `optional` **pending?**: `unknown`

Defined in: [src/resources/lxc/config-resource.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L24)

Desired pending value, if available.

***

### value?

> `optional` **value?**: `unknown`

Defined in: [src/resources/lxc/config-resource.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L23)

Current native value, if available.
