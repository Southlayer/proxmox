# Interface: UpidInfo

Defined in: [src/tasks/types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L4)

Validated native UPID metadata; numeric timestamps use Unix seconds.

## Extended by

- [`TaskStatus`](TaskStatus.md)
- [`TaskEntry`](TaskEntry.md)

## Properties

### id

> **id**: `string`

Defined in: [src/tasks/types.ts:18](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L18)

Native operation ID, which may be empty.

***

### node

> **node**: `string`

Defined in: [src/tasks/types.ts:8](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L8)

Execution node.

***

### pid

> **pid**: `number`

Defined in: [src/tasks/types.ts:10](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L10)

Host process ID, not a guest PID.

***

### pstart

> **pstart**: `number`

Defined in: [src/tasks/types.ts:12](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L12)

Native process-start tick value; may exceed 32 bits.

***

### starttime

> **starttime**: `number`

Defined in: [src/tasks/types.ts:14](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L14)

Unix start time in seconds.

***

### type

> **type**: `string`

Defined in: [src/tasks/types.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L16)

Operation type, such as vzdump.

***

### upid

> **upid**: `string`

Defined in: [src/tasks/types.ts:6](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L6)

Native task identifier.

***

### user

> **user**: `string`

Defined in: [src/tasks/types.ts:20](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L20)

Native owner identity; not an authentication credential.
