# Function: inspectCertificateChain()

> **inspectCertificateChain**(`pem`): [`CertificateChainEntry`](../interfaces/CertificateChainEntry.md)[]

Defined in: [src/resources/certificates/chain.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/chain.ts#L13)

Inspects at most 32 PEM certificates/1 MiB without executing OpenSSL or modifying trust stores.

## Parameters

### pem

`string`

## Returns

[`CertificateChainEntry`](../interfaces/CertificateChainEntry.md)[]
