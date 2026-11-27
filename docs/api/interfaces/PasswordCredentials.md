# Interface: PasswordCredentials

Defined in: [src/auth/credentials.ts:12](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L12)

Credentials for any password-compatible realm; browser SSO is not supported.

## Properties

### password

> **password**: `string`

Defined in: [src/auth/credentials.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L16)

Password, retained for on-demand authentication and renewal.

***

### username

> **username**: `string`

Defined in: [src/auth/credentials.ts:14](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L14)

Fully qualified user@realm identity.
