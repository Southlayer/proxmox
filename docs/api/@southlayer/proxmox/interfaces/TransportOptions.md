# Interface: TransportOptions

Defined in: [src/core/transport.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L77)

Client-local HTTPS settings. Endpoint and CA are trusted deployment configuration.

## Extended by

- [`ClientOptions`](ClientOptions.md)

## Properties

### ca?

> `optional` **ca?**: `string`

Defined in: [src/core/transport.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L83)

PEM trust roots replacing defaults; hostname verification is still required.

***

### concurrency?

> `optional` **concurrency?**: `number`

Defined in: [src/core/transport.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L89)

Maximum active requests; excess requests fail without queuing. Default 16.

***

### endpoint

> **endpoint**: `string`

Defined in: [src/core/transport.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L79)

HTTPS origin or exact /api2/json base; no credentials, query or fragment.

***

### maxResponseBytes?

> `optional` **maxResponseBytes?**: `number`

Defined in: [src/core/transport.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L87)

Maximum response bytes buffered per request; default 1 MiB.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/core/transport.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L85)

Deadline covering connection and response consumption; default 15000 milliseconds.

***

### tls?

> `optional` **tls?**: [`TlsOptions`](TlsOptions.md)

Defined in: [src/core/transport.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L81)

Owned transport TLS policy; never changes process-global trust.
