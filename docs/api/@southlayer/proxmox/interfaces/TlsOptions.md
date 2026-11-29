# Interface: TlsOptions

Defined in: [src/core/transport.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L66)

Explicit client-local TLS trust policy.

## Properties

### ca?

> `optional` **ca?**: `string`

Defined in: [src/core/transport.ts:68](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L68)

PEM trust roots replacing system defaults; cannot be combined with top-level ca.

***

### rejectUnauthorized?

> `optional` **rejectUnauthorized?**: `boolean`

Defined in: [src/core/transport.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/core/transport.ts#L70)

Verify certificates and hostnames by default. False is only for isolated test infrastructure.
