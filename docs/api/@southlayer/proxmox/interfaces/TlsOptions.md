# Interface: TlsOptions

Defined in: [src/core/transport.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L70)

Explicit client-local TLS trust policy.

## Properties

### ca?

> `optional` **ca?**: `string`

Defined in: [src/core/transport.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L72)

PEM trust roots replacing system defaults; cannot be combined with top-level ca.

***

### rejectUnauthorized?

> `optional` **rejectUnauthorized?**: `boolean`

Defined in: [src/core/transport.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L74)

Verify certificates and hostnames by default. False is only for isolated test infrastructure.
