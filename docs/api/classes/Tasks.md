# Class: Tasks

Defined in: [src/tasks/collection.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/collection.ts#L14)

Existing cluster task access; no background monitoring is started by construction.

## Constructors

### Constructor

> **new Tasks**(`raw`, `closeSignal?`, `options?`): `Tasks`

Defined in: [src/tasks/collection.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/collection.ts#L25)

Creates inert task access.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

Shared authenticated API.

##### closeSignal?

`AbortSignal` = `...`

Client shutdown; standalone collections own their lifecycle.

##### options?

[`TaskMonitoringOptions`](../interfaces/TaskMonitoringOptions.md) = `{}`

#### Returns

`Tasks`

## Accessors

### closeSignal

#### Get Signature

> **get** **closeSignal**(): `AbortSignal`

Defined in: [src/tasks/collection.ts:16](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/collection.ts#L16)

Client shutdown for explicit operation adapters; reading this signal starts no polling.

##### Returns

`AbortSignal`

## Methods

### forNode()

> **forNode**(`node`): [`NodeTasks`](NodeTasks.md)

Defined in: [src/tasks/collection.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/collection.ts#L52)

Creates a node history scope without fetching anything.

#### Parameters

##### node

`string`

#### Returns

[`NodeTasks`](NodeTasks.md)

---

### fromReference()

> **fromReference**(`reference`): [`ProxmoxTask`](ProxmoxTask.md)

Defined in: [src/tasks/collection.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/collection.ts#L37)

Validates persisted identity and restores an inert handle.

#### Parameters

##### reference

[`TaskReference`](../interfaces/TaskReference.md)

#### Returns

[`ProxmoxTask`](ProxmoxTask.md)

---

### fromUPID()

> **fromUPID**(`upid`): [`ProxmoxTask`](ProxmoxTask.md)

Defined in: [src/tasks/collection.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/collection.ts#L33)

Restores a task without resubmitting work.

#### Parameters

##### upid

`string`

Native task identifier.

#### Returns

[`ProxmoxTask`](ProxmoxTask.md)

---

### list()

> **list**(`options?`): `Promise`\<[`TaskEntry`](../interfaces/TaskEntry.md)[]\>

Defined in: [src/tasks/collection.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/tasks/collection.ts#L41)

Lists recent visible cluster tasks; upstream supports no pagination or filters here.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`TaskEntry`](../interfaces/TaskEntry.md)[]\>
