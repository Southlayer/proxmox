# Interface: CertificateChainEntry

Defined in: src/resources/certificates/chain.ts:4

Parsed chain entry; inspection never adds trust or verifies a deployment hostname.

## Properties

### ca

> **ca**: `boolean`

Defined in: src/resources/certificates/chain.ts:10

Whether native parsing marks this certificate as a CA.

***

### fingerprint

> **fingerprint**: `string`

Defined in: src/resources/certificates/chain.ts:7

SHA-256 fingerprint.

***

### issuer

> **issuer**: `string`

Defined in: src/resources/certificates/chain.ts:6

Issuer distinguished name.

***

### notAfter

> **notAfter**: `number`

Defined in: src/resources/certificates/chain.ts:9

notAfter Unix milliseconds.

***

### notBefore

> **notBefore**: `number`

Defined in: src/resources/certificates/chain.ts:8

notBefore Unix milliseconds.

***

### subject

> **subject**: `string`

Defined in: src/resources/certificates/chain.ts:5

Subject distinguished name.
