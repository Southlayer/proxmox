# Interface: PasswordCredentials

Defined in: [src/auth/credentials.ts:12](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/auth/credentials.ts#L12)

Credentials for any password-compatible realm; browser SSO is not supported.

## Properties

### password

> **password**: `string`

Defined in: [src/auth/credentials.ts:16](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/auth/credentials.ts#L16)

Password, retained for on-demand authentication and renewal.

---

### username

> **username**: `string`

Defined in: [src/auth/credentials.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/auth/credentials.ts#L14)

Fully qualified user@realm identity.
