# Interface: RoutePolicyEntry

Defined in: [src/resources/sdn/routing.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L30)

Native route-map entry properties; compound rule semantics remain native.

## Properties

### action?

> `optional` **action?**: `"permit"` \| `"deny"`

Defined in: [src/resources/sdn/routing.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L31)

Native permit/deny action.

***

### call?

> `optional` **call?**: `string`

Defined in: [src/resources/sdn/routing.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L35)

Explicit referenced native route map.

***

### delete?

> `optional` **delete?**: readonly (`"match"` \| `"set"` \| `"call"` \| `"exit-action"`)[]

Defined in: [src/resources/sdn/routing.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L36)

Explicit optional native fields to remove on update; never inferred from omission.

***

### exit-action?

> `optional` **exit-action?**: `string`

Defined in: [src/resources/sdn/routing.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L34)

Native exit-action compound.

***

### match?

> `optional` **match?**: readonly `string`[]

Defined in: [src/resources/sdn/routing.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L33)

Native key/value match compounds.

***

### set?

> `optional` **set?**: readonly `string`[]

Defined in: [src/resources/sdn/routing.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/routing.ts#L32)

Native key/value set compounds.
