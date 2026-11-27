# Function: parseTaskProgress()

> **parseTaskProgress**(`context`, `parser?`): [`TaskProgress`](../interfaces/TaskProgress.md)

Defined in: [src/tasks/progress.ts:157](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/progress.ts#L157)

Validates parser evidence and degrades invalid/throwing parsers to unknown.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

Current status and one bounded page of log evidence.

### parser?

[`TaskProgressParser`](../type-aliases/TaskProgressParser.md)

Optional pure operation-specific parser.

## Returns

[`TaskProgress`](../interfaces/TaskProgress.md)

Progress without claiming completion from unreliable percentages.
