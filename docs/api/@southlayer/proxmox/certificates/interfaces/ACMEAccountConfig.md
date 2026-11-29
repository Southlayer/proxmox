# Interface: ACMEAccountConfig

Defined in: [src/resources/certificates/index.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L52)

Native cluster ACME account registration inputs.

## Properties

### contact

> **contact**: `string`

Defined in: [src/resources/certificates/index.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L53)

Native contact list, e.g. an email address.

***

### directory?

> `optional` **directory?**: `string`

Defined in: [src/resources/certificates/index.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L55)

Explicit CA directory URL; node-side network destination is trusted deployment configuration.

***

### eab-hmac-key?

> `optional` **eab-hmac-key?**: `string`

Defined in: [src/resources/certificates/index.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L57)

Sensitive external account binding key.

***

### eab-kid?

> `optional` **eab-kid?**: `string`

Defined in: [src/resources/certificates/index.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L56)

External account binding identity.

***

### tos\_url?

> `optional` **tos\_url?**: `string`

Defined in: [src/resources/certificates/index.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/certificates/index.ts#L54)

Explicit ToS URL indicates agreement; SDK never accepts terms automatically.
