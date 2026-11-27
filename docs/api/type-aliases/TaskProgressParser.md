# Type Alias: TaskProgressParser

> **TaskProgressParser** = (`context`) => `Omit`\<[`TaskProgress`](../interfaces/TaskProgress.md), `"status"`\> \| `null`

Defined in: [src/tasks/monitor-types.ts:53](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L53)

Pure synchronous parser extension; exceptions/invalid output degrade to unknown progress.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`Omit`\<[`TaskProgress`](../interfaces/TaskProgress.md), `"status"`\> \| `null`
