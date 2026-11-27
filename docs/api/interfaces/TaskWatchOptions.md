# Interface: TaskWatchOptions

Defined in: [src/tasks/monitor-types.ts:57](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L57)

Per-observer monitoring settings; intervals/timeouts are milliseconds.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Extended by

- [`TaskWaitOptions`](TaskWaitOptions.md)

## Properties

### interval?

> `optional` **interval?**: `number`

Defined in: [src/tasks/monitor-types.ts:61](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L61)

Poll interval; default 2000. Fastest active observer sets the next shared interval.

***

### intervalMs?

> `optional` **intervalMs?**: `number`

Defined in: [src/tasks/monitor-types.ts:65](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L65)

Alias for interval; conflicting values are rejected.

***

### monitoring?

> `optional` **monitoring?**: `"progress"` \| `"status"` \| `"full"`

Defined in: [src/tasks/monitor-types.ts:59](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L59)

status omits logs; progress reads logs only for a parser; full also delivers logs. watch defaults full, wait defaults status.

***

### parser?

> `optional` **parser?**: [`TaskProgressParser`](../type-aliases/TaskProgressParser.md)

Defined in: [src/tasks/monitor-types.ts:69](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L69)

Optional evidence parser; no default operation parser is assumed.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [src/tasks/monitor-types.ts:63](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L63)

Local monitoring deadline; default unlimited.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/tasks/monitor-types.ts:67](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L67)

Alias for timeout; conflicting values are rejected.
