# Class: Bulk

Defined in: [src/resources/bulk/index.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L28)

Stateless finite execution with bounded workers and no rollback or retry.

## Constructors

### Constructor

> **new Bulk**(): `Bulk`

#### Returns

`Bulk`

## Methods

### execute()

> **execute**\<`Input`, `Output`\>(`items`, `operation`, `options?`): `Promise`\<[`BulkResult`](../type-aliases/BulkResult.md)\<`Output`\>[]\>

Defined in: [src/resources/bulk/index.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L30)

Executes a defensive input array snapshot; caller retains resource handles. Task-returning callbacks do not imply task completion.

#### Type Parameters

##### Input

`Input`

##### Output

`Output`

#### Parameters

##### items

readonly `Input`[]

##### operation

(`item`, `options`) => `Promise`\<`Output`\>

##### options?

[`BulkOptions`](../interfaces/BulkOptions.md) = `{}`

#### Returns

`Promise`\<[`BulkResult`](../type-aliases/BulkResult.md)\<`Output`\>[]\>
