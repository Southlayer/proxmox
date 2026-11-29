# Type Alias: BulkResult\<T\>

> **BulkResult**\<`T`\> = `object` & (\{ `status`: `"fulfilled"`; `value`: `T`; \} \| \{ `code`: `string`; `outcomeUnknown`: `boolean`; `status`: `"rejected"`; \} \| \{ `status`: `"skipped"`; \})

Defined in: [src/resources/bulk/index.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/bulk/index.ts#L10)

Stable input-index result. Errors contain no remote messages or credentials.

## Type Parameters

### T

`T`

## Type Declaration

### index

> **index**: `number`

Original input position.
