# Interface: CertificateInfo

Defined in: [src/resources/certificates/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L17)

Native certificate metadata; validity timestamps do not prove a trusted chain.

## Properties

### filename?

> `optional` **filename?**: `string`

Defined in: [src/resources/certificates/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L18)

Native certificate filename.

***

### fingerprint?

> `optional` **fingerprint?**: `string`

Defined in: [src/resources/certificates/index.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L21)

SHA-256 fingerprint; observation only, never automatically trusted.

***

### issuer?

> `optional` **issuer?**: `string`

Defined in: [src/resources/certificates/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L20)

Issuer distinguished name.

***

### notAfter?

> `optional` **notAfter?**: `number`

Defined in: [src/resources/certificates/index.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L24)

notAfter Unix seconds.

***

### notBefore?

> `optional` **notBefore?**: `number`

Defined in: [src/resources/certificates/index.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L23)

notBefore Unix seconds.

***

### pem?

> `optional` **pem?**: `string`

Defined in: [src/resources/certificates/index.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L25)

Native PEM certificate, when returned.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/certificates/index.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L26)

Additional native metadata including SAN/public-key information.

***

### subject?

> `optional` **subject?**: `string`

Defined in: [src/resources/certificates/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L19)

Subject distinguished name.
