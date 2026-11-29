# Interface: CertificateInstall

Defined in: [src/resources/certificates/index.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L45)

Native custom chain/key installation; never silently restarts management.

## Properties

### certificates

> **certificates**: `string`

Defined in: [src/resources/certificates/index.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L46)

PEM chain, leaf first; upstream validates key matching and chain syntax.

***

### force?

> `optional` **force?**: `boolean`

Defined in: [src/resources/certificates/index.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L48)

Explicitly overwrite an existing custom/ACME certificate.

***

### key?

> `optional` **key?**: `string`

Defined in: [src/resources/certificates/index.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L47)

Optional sensitive PEM private key; never logged or persisted by the SDK.

***

### restart?

> `optional` **restart?**: `boolean`

Defined in: [src/resources/certificates/index.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L49)

Explicitly restart pveproxy; can interrupt management connectivity.
