# Class: NodeTasks

Defined in: [src/tasks/collection.ts:58](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/collection.ts#L58)

Node task history with native pagination and filters.

## Constructors

### Constructor

> **new NodeTasks**(`raw`, `node`): `NodeTasks`

Defined in: [src/tasks/collection.ts:60](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/collection.ts#L60)

Creates a node scope.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

Shared native access.

##### node

`string`

Validated node name.

#### Returns

`NodeTasks`

## Methods

### list()

> **list**(`options?`): `Promise`\<[`TaskEntry`](../interfaces/TaskEntry.md)[]\>

Defined in: [src/tasks/collection.ts:71](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/collection.ts#L71)

Lists visible archived/active tasks; defaults follow the native archive endpoint.

#### Parameters

##### options?

[`TaskListOptions`](../interfaces/TaskListOptions.md) = `{}`

Explicit native filters mapped to query parameters.

#### Returns

`Promise`\<[`TaskEntry`](../interfaces/TaskEntry.md)[]\>

One task history page; limit zero remains zero.
