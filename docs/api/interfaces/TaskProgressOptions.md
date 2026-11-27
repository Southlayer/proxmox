# Interface: TaskProgressOptions

Defined in: [src/tasks/monitor-types.ts:79](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L79)

One-shot progress settings; log data is fetched only when a parser is supplied.

## Extends

- [`TaskLogOptions`](TaskLogOptions.md)

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [src/tasks/types.ts:74](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L74)

Page size, 1–1000; default 50.

#### Inherited from

[`TaskLogOptions`](TaskLogOptions.md).[`limit`](TaskLogOptions.md#limit)

***

### offset?

> `optional` **offset?**: `number`

Defined in: [src/tasks/types.ts:72](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/types.ts#L72)

Zero-based upstream start offset; default zero.

#### Inherited from

[`TaskLogOptions`](TaskLogOptions.md).[`offset`](TaskLogOptions.md#offset)

***

### parser?

> `optional` **parser?**: [`TaskProgressParser`](../type-aliases/TaskProgressParser.md)

Defined in: [src/tasks/monitor-types.ts:81](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/tasks/monitor-types.ts#L81)

Optional operation-specific evidence parser.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`TaskLogOptions`](TaskLogOptions.md).[`signal`](TaskLogOptions.md#signal)
