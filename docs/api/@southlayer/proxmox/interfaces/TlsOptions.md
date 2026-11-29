# Interface: TlsOptions

Defined in: [src/core/transport.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L69)

Explicit client-local TLS trust policy.

## Properties

### ca?

> `optional` **ca?**: `string`

Defined in: [src/core/transport.ts:71](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L71)

PEM trust roots replacing system defaults; cannot be combined with top-level ca.

***

### rejectUnauthorized?

> `optional` **rejectUnauthorized?**: `boolean`

Defined in: [src/core/transport.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L73)

Verify certificates and hostnames by default. False is only for isolated test infrastructure.
