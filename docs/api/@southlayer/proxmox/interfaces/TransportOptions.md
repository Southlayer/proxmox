# Interface: TransportOptions

Defined in: [src/core/transport.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L76)

Client-local HTTPS settings. Endpoint and CA are trusted deployment configuration.

## Extended by

- [`ClientOptions`](ClientOptions.md)

## Properties

### ca?

> `optional` **ca?**: `string`

Defined in: [src/core/transport.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L82)

PEM trust roots replacing defaults; hostname verification is still required.

***

### concurrency?

> `optional` **concurrency?**: `number`

Defined in: [src/core/transport.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L88)

Maximum active requests; excess requests fail without queuing. Default 16.

***

### endpoint

> **endpoint**: `string`

Defined in: [src/core/transport.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L78)

HTTPS origin or exact /api2/json base; no credentials, query or fragment.

***

### maxResponseBytes?

> `optional` **maxResponseBytes?**: `number`

Defined in: [src/core/transport.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L86)

Maximum response bytes buffered per request; default 1 MiB.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/core/transport.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L84)

Deadline covering connection and response consumption; default 15000 milliseconds.

***

### tls?

> `optional` **tls?**: [`TlsOptions`](TlsOptions.md)

Defined in: [src/core/transport.ts:80](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L80)

Owned transport TLS policy; never changes process-global trust.
