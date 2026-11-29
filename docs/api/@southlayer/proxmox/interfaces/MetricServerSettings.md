# Interface: MetricServerSettings

Defined in: [src/resources/metrics/servers.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L7)

Common native external metric server settings.

## Extended by

- [`InfluxDBSettings`](InfluxDBSettings.md)
- [`GraphiteSettings`](GraphiteSettings.md)

## Properties

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/metrics/servers.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L10)

Disable native exporting.

***

### mtu?

> `optional` **mtu?**: `number`

Defined in: [src/resources/metrics/servers.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L11)

Datagram MTU bytes.

***

### port?

> `optional` **port?**: `number`

Defined in: [src/resources/metrics/servers.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L9)

Destination TCP/UDP port.

***

### server?

> `optional` **server?**: `string`

Defined in: [src/resources/metrics/servers.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L8)

Native destination hostname or IP; trusted deployment configuration.

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [src/resources/metrics/servers.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L12)

Native connect timeout seconds.
