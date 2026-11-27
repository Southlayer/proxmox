# Interface: TransportOptions

Defined in: [src/core/transport.ts:66](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/core/transport.ts#L66)

Client-local HTTPS settings. Endpoint and CA are trusted deployment configuration.

## Extended by

- [`ClientOptions`](ClientOptions.md)

## Properties

### ca?

> `optional` **ca?**: `string`

Defined in: [src/core/transport.ts:70](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/core/transport.ts#L70)

PEM trust roots replacing defaults; hostname verification is still required.

***

### concurrency?

> `optional` **concurrency?**: `number`

Defined in: [src/core/transport.ts:76](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/core/transport.ts#L76)

Maximum active requests; excess requests fail without queuing. Default 16.

***

### endpoint

> **endpoint**: `string`

Defined in: [src/core/transport.ts:68](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/core/transport.ts#L68)

HTTPS origin or exact /api2/json base; no credentials, query or fragment.

***

### maxResponseBytes?

> `optional` **maxResponseBytes?**: `number`

Defined in: [src/core/transport.ts:74](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/core/transport.ts#L74)

Maximum response bytes buffered per request; default 1 MiB.

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/core/transport.ts:72](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/core/transport.ts#L72)

Deadline covering connection and response consumption; default 15000 milliseconds.
