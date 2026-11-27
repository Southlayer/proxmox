# Interface: TaskWaitOptions

Defined in: [src/tasks/monitor-types.ts:72](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L72)

Wait callbacks are explicit application code and may contain sensitive output.

## Extends

- [`TaskWatchOptions`](TaskWatchOptions.md)

## Properties

### interval?

> `optional` **interval?**: `number`

Defined in: [src/tasks/monitor-types.ts:61](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L61)

Poll interval; default 2000. Fastest active observer sets the next shared interval.

#### Inherited from

[`TaskWatchOptions`](TaskWatchOptions.md).[`interval`](TaskWatchOptions.md#interval)

***

### intervalMs?

> `optional` **intervalMs?**: `number`

Defined in: [src/tasks/monitor-types.ts:65](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L65)

Alias for interval; conflicting values are rejected.

#### Inherited from

[`TaskWatchOptions`](TaskWatchOptions.md).[`intervalMs`](TaskWatchOptions.md#intervalms)

***

### monitoring?

> `optional` **monitoring?**: `"progress"` \| `"status"` \| `"full"`

Defined in: [src/tasks/monitor-types.ts:59](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L59)

status omits logs; progress reads logs only for a parser; full also delivers logs. watch defaults full, wait defaults status.

#### Inherited from

[`TaskWatchOptions`](TaskWatchOptions.md).[`monitoring`](TaskWatchOptions.md#monitoring)

***

### onLog?

> `optional` **onLog?**: (`line`) => `void` \| `Promise`\<`void`\>

Defined in: [src/tasks/monitor-types.ts:76](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L76)

Receives incremental native log lines serially, without automatic console output.

#### Parameters

##### line

[`TaskLogLine`](TaskLogLine.md)

#### Returns

`void` \| `Promise`\<`void`\>

***

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void` \| `Promise`\<`void`\>

Defined in: [src/tasks/monitor-types.ts:74](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L74)

Receives progress serially; slow callbacks can overflow this observer only.

#### Parameters

##### progress

[`TaskProgress`](TaskProgress.md)

#### Returns

`void` \| `Promise`\<`void`\>

***

### parser?

> `optional` **parser?**: [`TaskProgressParser`](../type-aliases/TaskProgressParser.md)

Defined in: [src/tasks/monitor-types.ts:69](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L69)

Optional evidence parser; no default operation parser is assumed.

#### Inherited from

[`TaskWatchOptions`](TaskWatchOptions.md).[`parser`](TaskWatchOptions.md#parser)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`TaskWatchOptions`](TaskWatchOptions.md).[`signal`](TaskWatchOptions.md#signal)

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [src/tasks/monitor-types.ts:63](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L63)

Local monitoring deadline; default unlimited.

#### Inherited from

[`TaskWatchOptions`](TaskWatchOptions.md).[`timeout`](TaskWatchOptions.md#timeout)

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/tasks/monitor-types.ts:67](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L67)

Alias for timeout; conflicting values are rejected.

#### Inherited from

[`TaskWatchOptions`](TaskWatchOptions.md).[`timeoutMs`](TaskWatchOptions.md#timeoutms)
