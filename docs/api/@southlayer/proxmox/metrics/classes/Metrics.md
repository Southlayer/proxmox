# Class: Metrics

Defined in: [src/resources/metrics/index.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/index.ts#L36)

Reusable native numeric-series boundary, retaining resource-specific semantics and metric keys.

## Methods

### rrd()

> **rrd**(`options`): `Promise`\<`Readonly`\<`Record`\<`string`, `number` \| `null`\>\>[]\>

Defined in: [src/resources/metrics/index.ts:44](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/index.ts#L44)

Reads native buckets once; requires the resource's audit privilege. Cancellation stops local waiting only.

#### Parameters

##### options

[`RRDOptions`](../interfaces/RRDOptions.md)

#### Returns

`Promise`\<`Readonly`\<`Record`\<`string`, `number` \| `null`\>\>[]\>
