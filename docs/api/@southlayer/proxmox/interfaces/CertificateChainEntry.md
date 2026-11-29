# Interface: CertificateChainEntry

Defined in: [src/resources/certificates/chain.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/chain.ts#L4)

Parsed chain entry; inspection never adds trust or verifies a deployment hostname.

## Properties

### ca

> **ca**: `boolean`

Defined in: [src/resources/certificates/chain.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/chain.ts#L10)

Whether native parsing marks this certificate as a CA.

***

### fingerprint

> **fingerprint**: `string`

Defined in: [src/resources/certificates/chain.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/chain.ts#L7)

SHA-256 fingerprint.

***

### issuer

> **issuer**: `string`

Defined in: [src/resources/certificates/chain.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/chain.ts#L6)

Issuer distinguished name.

***

### notAfter

> **notAfter**: `number`

Defined in: [src/resources/certificates/chain.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/chain.ts#L9)

notAfter Unix milliseconds.

***

### notBefore

> **notBefore**: `number`

Defined in: [src/resources/certificates/chain.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/chain.ts#L8)

notBefore Unix milliseconds.

***

### subject

> **subject**: `string`

Defined in: [src/resources/certificates/chain.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/chain.ts#L5)

Subject distinguished name.
