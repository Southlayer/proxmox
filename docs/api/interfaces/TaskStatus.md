# Interface: TaskStatus

Defined in: [src/tasks/types.ts:34](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L34)

Parsed native status and reliable lifecycle evidence.

## Extends

- [`UpidInfo`](UpidInfo.md)

## Properties

### exitstatus?

> `optional` **exitstatus?**: `string`

Defined in: [src/tasks/types.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L40)

Native exit text; may contain sensitive remote output. Never logged automatically.

***

### id

> **id**: `string`

Defined in: [src/tasks/types.ts:18](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L18)

Native operation ID, which may be empty.

#### Inherited from

[`UpidInfo`](UpidInfo.md).[`id`](UpidInfo.md#id)

***

### node

> **node**: `string`

Defined in: [src/tasks/types.ts:8](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L8)

Execution node.

#### Inherited from

[`UpidInfo`](UpidInfo.md).[`node`](UpidInfo.md#node)

***

### pid

> **pid**: `number`

Defined in: [src/tasks/types.ts:10](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L10)

Host process ID, not a guest PID.

#### Inherited from

[`UpidInfo`](UpidInfo.md).[`pid`](UpidInfo.md#pid)

***

### pstart

> **pstart**: `number`

Defined in: [src/tasks/types.ts:12](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L12)

Native process-start tick value; may exceed 32 bits.

#### Inherited from

[`UpidInfo`](UpidInfo.md).[`pstart`](UpidInfo.md#pstart)

***

### starttime

> **starttime**: `number`

Defined in: [src/tasks/types.ts:14](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L14)

Unix start time in seconds.

#### Inherited from

[`UpidInfo`](UpidInfo.md).[`starttime`](UpidInfo.md#starttime)

***

### state

> **state**: [`TaskState`](../type-aliases/TaskState.md)

Defined in: [src/tasks/types.ts:36](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L36)

Normalized state.

***

### status

> **status**: `string`

Defined in: [src/tasks/types.ts:38](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L38)

Native running/stopped or future status string.

***

### type

> **type**: `string`

Defined in: [src/tasks/types.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L16)

Operation type, such as vzdump.

#### Inherited from

[`UpidInfo`](UpidInfo.md).[`type`](UpidInfo.md#type)

***

### upid

> **upid**: `string`

Defined in: [src/tasks/types.ts:6](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L6)

Native task identifier.

#### Inherited from

[`UpidInfo`](UpidInfo.md).[`upid`](UpidInfo.md#upid)

***

### user

> **user**: `string`

Defined in: [src/tasks/types.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L20)

Native owner identity; not an authentication credential.

#### Inherited from

[`UpidInfo`](UpidInfo.md).[`user`](UpidInfo.md#user)

***

### warnings

> **warnings**: `boolean`

Defined in: [src/tasks/types.ts:42](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L42)

True when the task succeeded with native WARNINGS status.
