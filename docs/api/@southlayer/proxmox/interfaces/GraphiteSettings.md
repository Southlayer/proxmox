# Interface: GraphiteSettings

Defined in: [src/resources/metrics/servers.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L26)

Native Graphite connection configuration.

## Extends

- [`MetricServerSettings`](MetricServerSettings.md)

## Properties

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/metrics/servers.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L10)

Disable native exporting.

#### Inherited from

[`MetricServerSettings`](MetricServerSettings.md).[`disable`](MetricServerSettings.md#disable)

***

### mtu?

> `optional` **mtu?**: `number`

Defined in: [src/resources/metrics/servers.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L11)

Datagram MTU bytes.

#### Inherited from

[`MetricServerSettings`](MetricServerSettings.md).[`mtu`](MetricServerSettings.md#mtu)

***

### path?

> `optional` **path?**: `string`

Defined in: [src/resources/metrics/servers.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L28)

Native metric root path.

***

### port?

> `optional` **port?**: `number`

Defined in: [src/resources/metrics/servers.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L9)

Destination TCP/UDP port.

#### Inherited from

[`MetricServerSettings`](MetricServerSettings.md).[`port`](MetricServerSettings.md#port)

***

### proto?

> `optional` **proto?**: `"tcp"` \| `"udp"`

Defined in: [src/resources/metrics/servers.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/metrics/servers.ts#L27)

Native protocol, upstream default UDP.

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
