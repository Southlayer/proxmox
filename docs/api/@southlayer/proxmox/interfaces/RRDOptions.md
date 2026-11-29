# Interface: RRDOptions

Defined in: [src/resources/metrics/rrd.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/rrd.ts#L9)

Native historical data request; no polling, caching or persistence.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### aggregation?

> `optional` **aggregation?**: `"max"` \| `"average"`

Defined in: [src/resources/metrics/rrd.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/rrd.ts#L12)

Native consolidation function; defaults to upstream AVERAGE.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### timeframe

> **timeframe**: `"day"` \| `"hour"` \| `"month"` \| `"year"` \| `"week"` \| `"decade"`

Defined in: [src/resources/metrics/rrd.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/rrd.ts#L10)

Historical window; decade is available only for nodes in the pinned source.
