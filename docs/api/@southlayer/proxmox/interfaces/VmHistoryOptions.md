# Interface: VmHistoryOptions

Defined in: [src/resources/metrics/vm-types.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L87)

Native historical window and consolidation; existing rrd options remain supported.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### cf?

> `optional` **cf?**: `"MAX"` \| `"AVERAGE"`

Defined in: [src/resources/metrics/vm-types.ts:92](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L92)

Native consolidation; default AVERAGE.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### timeframe

> **timeframe**: `"day"` \| `"hour"` \| `"month"` \| `"year"` \| `"week"`

Defined in: [src/resources/metrics/vm-types.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L88)

Native window, excluding node-only decade.
