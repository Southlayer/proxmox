# Class: NodeMetrics

Defined in: [src/resources/metrics/resource.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L26)

Host metrics share the RRD boundary but retain host-specific normalization.

## Extends

- [`Metrics`](Metrics.md)

## Methods

### current()

> **current**(`options?`): `Promise`\<[`NodeMetricsObservation`](../interfaces/NodeMetricsObservation.md)\>

Defined in: [src/resources/metrics/resource.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L37)

Collects one native host status observation without guest-side inference or polling.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`NodeMetricsObservation`](../interfaces/NodeMetricsObservation.md)\>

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
