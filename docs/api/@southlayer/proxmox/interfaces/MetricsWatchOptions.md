# Interface: MetricsWatchOptions

Defined in: [src/resources/metrics/vm-types.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L95)

Explicit demand-driven sampling; no retry or overlapping requests.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### interval?

> `optional` **interval?**: `number`

Defined in: [src/resources/metrics/vm-types.ts:96](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm-types.ts#L96)

Minimum delay between requests in milliseconds; default 2000, range 10–2147483647.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
