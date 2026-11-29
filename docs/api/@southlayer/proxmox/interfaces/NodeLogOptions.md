# Interface: NodeLogOptions

Defined in: [src/resources/nodes/system.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L29)

Bounded native text-log request.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### limit?

> `optional` **limit?**: `number`

Defined in: [src/resources/nodes/system.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L31)

Maximum lines, default 100; SDK range 1–10000.

***

### service?

> `optional` **service?**: `string`

Defined in: [src/resources/nodes/system.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L34)

Native service ID filter.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### since?

> `optional` **since?**: `string`

Defined in: [src/resources/nodes/system.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L32)

Native date-time lower bound.

***

### start?

> `optional` **start?**: `number`

Defined in: [src/resources/nodes/system.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L30)

Start offset; default native zero.

***

### until?

> `optional` **until?**: `string`

Defined in: [src/resources/nodes/system.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L33)

Native date-time upper bound.
