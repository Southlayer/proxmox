# Interface: NodeJournalOptions

Defined in: [src/resources/nodes/system.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L37)

Native journal request; returns finite JSON arrays, never continuous follow mode.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### endcursor?

> `optional` **endcursor?**: `string`

Defined in: [src/resources/nodes/system.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L41)

Native journal cursor; mutually exclusive with until.

***

### lastentries?

> `optional` **lastentries?**: `number`

Defined in: [src/resources/nodes/system.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L42)

Tail count, default 100, SDK cap 10000; incompatible with ranges.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### since?

> `optional` **since?**: `number`

Defined in: [src/resources/nodes/system.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L38)

Unix-second lower bound.

***

### startcursor?

> `optional` **startcursor?**: `string`

Defined in: [src/resources/nodes/system.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L40)

Native journal cursor; mutually exclusive with since.

***

### structured?

> `optional` **structured?**: `boolean`

Defined in: [src/resources/nodes/system.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L43)

Native structured entries rather than rendered text.

***

### until?

> `optional` **until?**: `number`

Defined in: [src/resources/nodes/system.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/nodes/system.ts#L39)

Unix-second upper bound.
