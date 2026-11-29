# Class: MetricServer

Defined in: [src/resources/metrics/servers.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L89)

Explicit native configuration handle with no local export loop.

## Methods

### configure()

> **configure**(`type`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/metrics/servers.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L106)

Applies a caller-specified backend schema; native plugin validates actual configured type and tests destination connectivity.

#### Parameters

##### type

`"influxdb"` \| `"graphite"`

##### config

[`InfluxDBSettings`](../interfaces/InfluxDBSettings.md) \| [`GraphiteSettings`](../interfaces/GraphiteSettings.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/metrics/servers.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L127)

Deletes native exporter configuration; does not delete external monitoring data.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/metrics/servers.ts:98](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L98)

Reads native configuration, stripping any sensitive token if future native schemas return it.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### setEnabled()

> **setEnabled**(`enabled`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/metrics/servers.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L117)

Explicit native enable/disable operation, including native connection-test behavior.

#### Parameters

##### enabled

`boolean`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>
