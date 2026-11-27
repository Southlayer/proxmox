# Class: ProxmoxTask

Defined in: [src/tasks/task.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L36)

Handle for an existing remote operation; construction never submits or polls work.

## Properties

### info

> `readonly` **info**: `Readonly`\<[`UpidInfo`](../interfaces/UpidInfo.md)\>

Defined in: [src/tasks/task.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L38)

Immutable metadata derived from the validated UPID.

## Accessors

### node

#### Get Signature

> **get** **node**(): `string`

Defined in: [src/tasks/task.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L59)

Node executing this task.

##### Returns

`string`

***

### upid

#### Get Signature

> **get** **upid**(): `string`

Defined in: [src/tasks/task.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L55)

Native identifier; safe to persist, but includes owner identity.

##### Returns

`string`

## Methods

### cancel()

> **cancel**(`options?`): `Promise`\<`void`\>

Defined in: [src/tasks/task.ts:100](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L100)

Explicitly requests remote cancellation; owner or node Sys.Modify is required.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local I/O cancellation only.

#### Returns

`Promise`\<`void`\>

When the DELETE request is accepted, not when the task has stopped.

#### Throws

Unknown write outcomes require reconciliation; no retry occurs.

***

### logs()

> **logs**(`options?`): `Promise`\<[`TaskLogPage`](../interfaces/TaskLogPage.md)\>

Defined in: [src/tasks/task.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L86)

Reads one bounded log page; log text can contain secrets and is never logged automatically.

#### Parameters

##### options?

[`TaskLogOptions`](../interfaces/TaskLogOptions.md) = `{}`

Offset, bounded page size and local cancellation.

#### Returns

`Promise`\<[`TaskLogPage`](../interfaces/TaskLogPage.md)\>

Native one-based lines and next zero-based offset; total when available.

***

### progress()

> **progress**(`options?`): `Promise`\<[`TaskProgress`](../interfaces/TaskProgress.md)\>

Defined in: [src/tasks/task.ts:192](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L192)

Reads progress once; log evidence is fetched only when a parser is supplied.

#### Parameters

##### options?

[`TaskProgressOptions`](../interfaces/TaskProgressOptions.md) = `{}`

Optional operation-specific parser and bounded log page.

#### Returns

`Promise`\<[`TaskProgress`](../interfaces/TaskProgress.md)\>

Null percentage unless reliable evidence is supplied.

***

### result()

> **result**(`options?`): `Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md) \| `undefined`\>

Defined in: [src/tasks/task.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L77)

Reads current result evidence; returns undefined while the task is still running.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md) \| `undefined`\>

***

### status()

> **status**(`options?`): `Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md)\>

Defined in: [src/tasks/task.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L67)

Reads task status. Owners can read their tasks; others need node Sys.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md)\>

Evidence-based state with native exit status retained.

***

### toJSON()

> **toJSON**(): [`TaskReference`](../interfaces/TaskReference.md)

Defined in: [src/tasks/task.ts:110](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L110)

Returns credential-free identity only, without endpoint/session/log data.

#### Returns

[`TaskReference`](../interfaces/TaskReference.md)

***

### wait()

> **wait**(`options?`): `Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md)\>

Defined in: [src/tasks/task.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L128)

Waits for reliable success and terminal log drain; never cancels remote work.

#### Parameters

##### options?

[`TaskWaitOptions`](../interfaces/TaskWaitOptions.md) = `{}`

Local settings and optional serial application callbacks.

#### Returns

`Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md)\>

Final success, including native warning success.

#### Throws

For failed remote execution.

#### Throws

For terminal state without reliable exit evidence.

***

### watch()

> **watch**(`options?`): `AsyncIterableIterator`\<[`TaskEvent`](../type-aliases/TaskEvent.md)\>

Defined in: [src/tasks/task.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/tasks/task.ts#L118)

Creates an idle iterator; polling starts only on its first next().

#### Parameters

##### options?

[`TaskWatchOptions`](../interfaces/TaskWatchOptions.md) = `{}`

Local cadence, deadline, cancellation and evidence parser.

#### Returns

`AsyncIterableIterator`\<[`TaskEvent`](../type-aliases/TaskEvent.md)\>

Local subscription sharing one poller per active task.
