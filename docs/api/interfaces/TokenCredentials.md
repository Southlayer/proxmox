# Interface: TokenCredentials

Defined in: [src/auth/credentials.ts:5](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/auth/credentials.ts#L5)

API token credentials. Keep configuration objects out of logs.

## Properties

### id

> **id**: `string`

Defined in: [src/auth/credentials.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/auth/credentials.ts#L7)

Fully qualified user@realm!token identifier.

---

### secret

> **secret**: `string`

Defined in: [src/auth/credentials.ts:9](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/auth/credentials.ts#L9)

Token secret; retained in memory only.
