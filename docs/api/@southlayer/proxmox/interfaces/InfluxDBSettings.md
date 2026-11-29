# Interface: InfluxDBSettings

Defined in: [src/resources/metrics/servers.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L15)

Native InfluxDB connection configuration.

## Extends

- [`MetricServerSettings`](MetricServerSettings.md)

## Properties

### api-path-prefix?

> `optional` **api-path-prefix?**: `string`

Defined in: [src/resources/metrics/servers.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L23)

Reverse proxy API path prefix.

***

### bucket?

> `optional` **bucket?**: `string`

Defined in: [src/resources/metrics/servers.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L19)

InfluxDB bucket/database.

***

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/metrics/servers.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L10)

Disable native exporting.

#### Inherited from

[`MetricServerSettings`](MetricServerSettings.md).[`disable`](MetricServerSettings.md#disable)

***

### influxdbproto?

> `optional` **influxdbproto?**: `"udp"` \| `"http"` \| `"https"`

Defined in: [src/resources/metrics/servers.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L16)

Native transport protocol; upstream defaults to UDP.

***

### max-body-size?

> `optional` **max-body-size?**: `number`

Defined in: [src/resources/metrics/servers.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L22)

HTTP batch size bytes.

***

### mtu?

> `optional` **mtu?**: `number`

Defined in: [src/resources/metrics/servers.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L11)

Datagram MTU bytes.

#### Inherited from

[`MetricServerSettings`](MetricServerSettings.md).[`mtu`](MetricServerSettings.md#mtu)

***

### organization?

> `optional` **organization?**: `string`

Defined in: [src/resources/metrics/servers.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L18)

InfluxDB organization for HTTP v2.

***

### port?

> `optional` **port?**: `number`

Defined in: [src/resources/metrics/servers.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L9)

Destination TCP/UDP port.

#### Inherited from

[`MetricServerSettings`](MetricServerSettings.md).[`port`](MetricServerSettings.md#port)

***

### server?

> `optional` **server?**: `string`

Defined in: [src/resources/metrics/servers.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L8)

Native destination hostname or IP; trusted deployment configuration.

#### Inherited from

[`MetricServerSettings`](MetricServerSettings.md).[`server`](MetricServerSettings.md#server)

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [src/resources/metrics/servers.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L12)

Native connect timeout seconds.

#### Inherited from

[`MetricServerSettings`](MetricServerSettings.md).[`timeout`](MetricServerSettings.md#timeout)

***

### token?

> `optional` **token?**: `string`

Defined in: [src/resources/metrics/servers.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L20)

Sensitive native token (or compatibility user:password); never persisted by SDK.

***

### verify-certificate?

> `optional` **verify-certificate?**: `boolean`

Defined in: [src/resources/metrics/servers.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L21)

Explicit remote TLS verification policy; secure upstream default true.
