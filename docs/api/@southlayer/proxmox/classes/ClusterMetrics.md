# Class: ClusterMetrics

Defined in: [src/resources/metrics/resource.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L116)

Cluster observation facade without a fabricated cluster RRD endpoint or hidden fan-out.

## Methods

### current()

> **current**(`options?`): `Promise`\<[`ClusterMetricsObservation`](../interfaces/ClusterMetricsObservation.md)\>

Defined in: [src/resources/metrics/resource.ts:122](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/resource.ts#L122)

Reads one native cluster resource snapshot with no host/guest detail fan-out.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ClusterMetricsObservation`](../interfaces/ClusterMetricsObservation.md)\>
