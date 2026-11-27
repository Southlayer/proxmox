# Interface: TaskProgressContext

Defined in: [src/tasks/monitor-types.ts:44](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L44)

Inputs to a pure, operation-specific parser; never an unbounded full log.

## Properties

### logs

> **logs**: readonly `Readonly`\<[`TaskLogLine`](TaskLogLine.md)\>[]

Defined in: [src/tasks/monitor-types.ts:50](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L50)

One bounded log page; parsers must not assume it contains the entire operation.

***

### reference

> **reference**: `Readonly`\<[`TaskReference`](TaskReference.md)\>

Defined in: [src/tasks/monitor-types.ts:46](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L46)

Stable task identity.

***

### status

> **status**: `Readonly`\<[`TaskStatus`](TaskStatus.md)\>

Defined in: [src/tasks/monitor-types.ts:48](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L48)

Current reliable native status.
