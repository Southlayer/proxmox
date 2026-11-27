# Class: ProxmoxTask

Defined in: [src/tasks/task.ts:36](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L36)

Handle for an existing remote operation; construction never submits or polls work.

## Constructors

### Constructor

> **new ProxmoxTask**(`raw`, `upid`, `monitor?`): `ProxmoxTask`

Defined in: [src/tasks/task.ts:46](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L46)

Creates an inert handle; prefer client.tasks factories for shared lifecycle/polling.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

Authenticated native access.

##### upid

`string`

Existing identifier, not a request to submit work.

##### monitor?

`TaskMonitor` = `...`

Client-local registry; factories supply shared shutdown-aware polling.

#### Returns

`ProxmoxTask`

#### Throws

For malformed UPIDs.

## Properties

### info

> `readonly` **info**: `Readonly`\<[`UpidInfo`](../interfaces/UpidInfo.md)\>

Defined in: [src/tasks/task.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L38)

Immutable metadata derived from the validated UPID.

## Accessors

### node

#### Get Signature

> **get** **node**(): `string`

Defined in: [src/tasks/task.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L58)

Node executing this task.

##### Returns

`string`

---

### upid

#### Get Signature

> **get** **upid**(): `string`

Defined in: [src/tasks/task.ts:54](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L54)

Native identifier; safe to persist, but includes owner identity.

##### Returns

`string`

## Methods

### cancel()

> **cancel**(`options?`): `Promise`\<`void`\>

Defined in: [src/tasks/task.ts:99](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L99)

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

---

### logs()

> **logs**(`options?`): `Promise`\<[`TaskLogPage`](../interfaces/TaskLogPage.md)\>

Defined in: [src/tasks/task.ts:85](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L85)

Reads one bounded log page; log text can contain secrets and is never logged automatically.

#### Parameters

##### options?

[`TaskLogOptions`](../interfaces/TaskLogOptions.md) = `{}`

Offset, bounded page size and local cancellation.

#### Returns

`Promise`\<[`TaskLogPage`](../interfaces/TaskLogPage.md)\>

Native one-based lines and next zero-based offset; total when available.

---

### progress()

> **progress**(`options?`): `Promise`\<[`TaskProgress`](../interfaces/TaskProgress.md)\>

Defined in: [src/tasks/task.ts:191](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L191)

Reads progress once; log evidence is fetched only when a parser is supplied.

#### Parameters

##### options?

[`TaskProgressOptions`](../interfaces/TaskProgressOptions.md) = `{}`

Optional operation-specific parser and bounded log page.

#### Returns

`Promise`\<[`TaskProgress`](../interfaces/TaskProgress.md)\>

Null percentage unless reliable evidence is supplied.

---

### result()

> **result**(`options?`): `Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md) \| `undefined`\>

Defined in: [src/tasks/task.ts:76](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L76)

Reads current result evidence; returns undefined while the task is still running.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md) \| `undefined`\>

---

### status()

> **status**(`options?`): `Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md)\>

Defined in: [src/tasks/task.ts:66](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L66)

Reads task status. Owners can read their tasks; others need node Sys.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation.

#### Returns

`Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md)\>

Evidence-based state with native exit status retained.

---

### toJSON()

> **toJSON**(): [`TaskReference`](../interfaces/TaskReference.md)

Defined in: [src/tasks/task.ts:109](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L109)

Returns credential-free identity only, without endpoint/session/log data.

#### Returns

[`TaskReference`](../interfaces/TaskReference.md)

---

### wait()

> **wait**(`options?`): `Promise`\<[`TaskStatus`](../interfaces/TaskStatus.md)\>

Defined in: [src/tasks/task.ts:127](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L127)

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

---

### watch()

> **watch**(`options?`): `AsyncIterableIterator`\<[`TaskEvent`](../type-aliases/TaskEvent.md)\>

Defined in: [src/tasks/task.ts:117](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/task.ts#L117)

Creates an idle iterator; polling starts only on its first next().

#### Parameters

##### options?

[`TaskWatchOptions`](../interfaces/TaskWatchOptions.md) = `{}`

Local cadence, deadline, cancellation and evidence parser.

#### Returns

`AsyncIterableIterator`\<[`TaskEvent`](../type-aliases/TaskEvent.md)\>

Local subscription sharing one poller per active task.
