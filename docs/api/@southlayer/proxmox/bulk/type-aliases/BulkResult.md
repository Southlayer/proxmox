# Type Alias: BulkResult\<T\>

> **BulkResult**\<`T`\> = `object` & (\{ `status`: `"fulfilled"`; `value`: `T`; \} \| \{ `code`: `string`; `outcomeUnknown`: `boolean`; `status`: `"rejected"`; `task?`: [`TaskReference`](../../interfaces/TaskReference.md); \} \| \{ `reason?`: `"cancelled"` \| `"closed"` \| `"timeout"` \| `"fail-fast"`; `status`: `"skipped"`; \})

Defined in: [src/resources/bulk/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L19)

Stable input-index result; errors never contain remote messages or credentials.

## Type Parameters

### T

`T`

## Type Declaration

### index

> **index**: `number`

Original input position.
