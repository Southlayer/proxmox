# Class: Bulk

Defined in: [src/resources/bulk/index.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L62)

Stateless finite execution; client-owned instances inherit client shutdown and dispatch limits.

## Constructors

### Constructor

> **new Bulk**(`lifetime?`, `maximumConcurrency?`): `Bulk`

Defined in: [src/resources/bulk/index.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L64)

Captures optional client-local lifecycle and dispatch capacity without I/O.

#### Parameters

##### lifetime?

`AbortSignal`

##### maximumConcurrency?

`number` = `64`

#### Returns

`Bulk`

## Methods

### execute()

> **execute**\<`Input`, `Output`\>(`items`, `operation`, `options?`): `Promise`\<[`BulkResult`](../type-aliases/BulkResult.md)\<`Output`\>[]\>

Defined in: [src/resources/bulk/index.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L78)

Executes a defensive input snapshot with bounded worker count, ordered outcomes and no retry or rollback.

#### Type Parameters

##### Input

`Input`

##### Output

`Output`

#### Parameters

##### items

readonly `Input`[]

##### operation

(`item`, `options`, `index`) => `Promise`\<`Output`\>

##### options?

[`BulkOptions`](../interfaces/BulkOptions.md) = `{}`

#### Returns

`Promise`\<[`BulkResult`](../type-aliases/BulkResult.md)\<`Output`\>[]\>

***

### executeTasks()

> **executeTasks**\<`Input`\>(`items`, `submit`, `options?`): `Promise`\<[`BulkResult`](../type-aliases/BulkResult.md)\<[`TaskReference`](../../interfaces/TaskReference.md) \| `null`\>[]\>

Defined in: [src/resources/bulk/index.ts:194](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L194)

Submits and monitors native tasks with existing shared task polling; failures retain references and obey fail-fast.

#### Type Parameters

##### Input

`Input`

#### Parameters

##### items

readonly `Input`[]

##### submit

(`item`, `options`, `index`) => `Promise`\<[`ProxmoxTask`](../../classes/ProxmoxTask.md) \| `null`\>

##### options?

[`BulkOptions`](../interfaces/BulkOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`BulkResult`](../type-aliases/BulkResult.md)\<[`TaskReference`](../../interfaces/TaskReference.md) \| `null`\>[]\>
