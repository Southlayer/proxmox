# Class: ContainerMetrics

Defined in: [src/resources/metrics/resource.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L75)

Container-specific current observation over the existing LXC status/RRD resource.

## Extends

- [`Metrics`](Metrics.md)

## Methods

### current()

> **current**(`options?`): `Promise`\<[`ContainerMetricsObservation`](../interfaces/ContainerMetricsObservation.md)\>

Defined in: [src/resources/metrics/resource.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L89)

Reads one cgroup/native status snapshot; absent fields remain absent.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ContainerMetricsObservation`](../interfaces/ContainerMetricsObservation.md)\>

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
