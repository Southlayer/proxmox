# Interface: TaskReference

Defined in: [src/tasks/types.ts:23](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L23)

Stable, credential-free task identity suitable for persistence.

## Properties

### node

> **node**: `string`

Defined in: [src/tasks/types.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L29)

Execution node, verified against the UPID.

***

### upid

> **upid**: `string`

Defined in: [src/tasks/types.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L27)

Native UPID.

***

### version

> **version**: `1`

Defined in: [src/tasks/types.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L25)

Reference format version.
