# Interface: TokenCredentials

Defined in: [src/auth/credentials.ts:5](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L5)

API token credentials. Keep configuration objects out of logs.

## Properties

### id

> **id**: `string`

Defined in: [src/auth/credentials.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L7)

Fully qualified user@realm!token identifier.

***

### secret

> **secret**: `string`

Defined in: [src/auth/credentials.ts:9](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L9)

Token secret; retained in memory only.
