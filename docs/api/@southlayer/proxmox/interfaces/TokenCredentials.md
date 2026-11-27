# Interface: TokenCredentials

Defined in: [src/auth/credentials.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/auth/credentials.ts#L5)

API token credentials. Keep configuration objects out of logs.

## Properties

### id

> **id**: `string`

Defined in: [src/auth/credentials.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/auth/credentials.ts#L7)

Fully qualified user@realm!token identifier.

***

### secret

> **secret**: `string`

Defined in: [src/auth/credentials.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/auth/credentials.ts#L9)

Token secret; retained in memory only.
