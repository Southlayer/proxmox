# Interface: ClientOptions

Defined in: [src/core/client.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L31)

Cluster connection settings. Keep endpoint/CA configuration under application control.

## Extends

- [`TransportOptions`](TransportOptions.md)

## Properties

### auth

> **auth**: [`Authentication`](../type-aliases/Authentication.md)

Defined in: [src/core/client.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L35)

Credentials scoped to this cluster.

***

### ca?

> `optional` **ca?**: `string`

Defined in: [src/core/transport.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L79)

PEM trust roots replacing defaults; hostname verification is still required.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`ca`](TransportOptions.md#ca)

***

### concurrency?

> `optional` **concurrency?**: `number`

Defined in: [src/core/transport.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L85)

Maximum active requests; excess requests fail without queuing. Default 16.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`concurrency`](TransportOptions.md#concurrency)

***

### endpoint

> **endpoint**: `string`

Defined in: [src/core/transport.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L75)

HTTPS origin or exact /api2/json base; no credentials, query or fragment.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`endpoint`](TransportOptions.md#endpoint)

***

### maxResponseBytes?

> `optional` **maxResponseBytes?**: `number`

Defined in: [src/core/transport.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L83)

Maximum response bytes buffered per request; default 1 MiB.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`maxResponseBytes`](TransportOptions.md#maxresponsebytes)

***

### taskMonitoring?

> `optional` **taskMonitoring?**: [`TaskMonitoringOptions`](TaskMonitoringOptions.md)

Defined in: [src/core/client.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L33)

Bounded task monitoring capacity; no background polling is started by configuration.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/core/transport.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L81)

Deadline covering connection and response consumption; default 15000 milliseconds.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`timeoutMs`](TransportOptions.md#timeoutms)

***

### tls?

> `optional` **tls?**: [`TlsOptions`](TlsOptions.md)

Defined in: [src/core/transport.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L77)

Owned transport TLS policy; never changes process-global trust.

#### Inherited from

[`TransportOptions`](TransportOptions.md).[`tls`](TransportOptions.md#tls)

***

### transport?

> `optional` **transport?**: [`Transport`](Transport.md)

Defined in: [src/core/client.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/core/client.ts#L37)

Optional caller-owned transport, never closed by this client.
