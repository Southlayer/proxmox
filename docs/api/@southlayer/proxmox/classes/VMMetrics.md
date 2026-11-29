# Class: VMMetrics

Defined in: [src/resources/metrics/vm.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm.ts#L16)

QEMU-specific observations over the existing RRD transport; no guest commands or hidden agent reads.

## Extends

- [`Metrics`](Metrics.md)

## Methods

### current()

> **current**(`options?`): `Promise`\<[`VmMetrics`](../interfaces/VmMetrics.md)\>

Defined in: [src/resources/metrics/vm.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm.ts#L29)

Reads one full native status response; requires VM.Audit. No polling or extra guest-agent requests.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VmMetrics`](../interfaces/VmMetrics.md)\>

***

### history()

> **history**(`options`): `Promise`\<[`VmHistoryPoint`](../interfaces/VmHistoryPoint.md)[]\>

Defined in: [src/resources/metrics/vm.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm.ts#L39)

Reads consolidated historical buckets in chronological order; untimed gaps sort last, stably.

#### Parameters

##### options

[`VmHistoryOptions`](../interfaces/VmHistoryOptions.md)

#### Returns

`Promise`\<[`VmHistoryPoint`](../interfaces/VmHistoryPoint.md)[]\>

***

### rrd()

> **rrd**(`options`): `Promise`\<`Readonly`\<`Record`\<`string`, `number` \| `null`\>\>[]\>

Defined in: [src/resources/metrics/rrd.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/rrd.ts#L44)

Reads native buckets once; requires the resource's audit privilege. Cancellation stops local waiting only.

#### Parameters

##### options

[`RRDOptions`](../interfaces/RRDOptions.md)

#### Returns

`Promise`\<`Readonly`\<`Record`\<`string`, `number` \| `null`\>\>[]\>

#### Inherited from

[`Metrics`](Metrics.md).[`rrd`](Metrics.md#rrd)

***

### watch()

> **watch**(`options?`): `AsyncIterableIterator`\<[`VmMetrics`](../interfaces/VmMetrics.md)\>

Defined in: [src/resources/metrics/vm.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/vm.ts#L57)

Starts an explicit demand-driven polling iterator; failures terminate without retry, and break releases local resources.

#### Parameters

##### options?

[`MetricsWatchOptions`](../interfaces/MetricsWatchOptions.md) = `{}`

#### Returns

`AsyncIterableIterator`\<[`VmMetrics`](../interfaces/VmMetrics.md)\>
