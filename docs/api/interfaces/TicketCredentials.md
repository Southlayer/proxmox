# Interface: TicketCredentials

Defined in: [src/auth/credentials.ts:19](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L19)

Existing ticket session; renewal is disabled unless renewAs is supplied.

## Properties

### csrfToken?

> `optional` **csrfToken?**: `string`

Defined in: [src/auth/credentials.ts:23](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L23)

CSRF token required for writes.

***

### expiresAt?

> `optional` **expiresAt?**: `number`

Defined in: [src/auth/credentials.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L25)

Epoch milliseconds; when absent, expiry remains unknown.

***

### renewAs?

> `optional` **renewAs?**: `string`

Defined in: [src/auth/credentials.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L27)

Fully qualified identity explicitly enabling renewal with the current ticket.

***

### ticket

> **ticket**: `string`

Defined in: [src/auth/credentials.ts:21](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L21)

Signed PVE ticket; not a challenge ticket.
