# Type Alias: TaskProgressParser

> **TaskProgressParser** = (`context`) => `Omit`\<[`TaskProgress`](../interfaces/TaskProgress.md), `"status"`\> \| `null`

Defined in: [src/tasks/monitor-types.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/tasks/monitor-types.ts#L53)

Pure synchronous parser extension; exceptions/invalid output degrade to unknown progress.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`Omit`\<[`TaskProgress`](../interfaces/TaskProgress.md), `"status"`\> \| `null`
