# Type Alias: Authentication

> **Authentication** = \{ `credentials`: [`TokenCredentials`](../interfaces/TokenCredentials.md); `kind`: `"token"`; \} \| \{ `credentials`: [`PasswordCredentials`](../interfaces/PasswordCredentials.md); `kind`: `"password"`; \} \| \{ `credentials`: [`TicketCredentials`](../interfaces/TicketCredentials.md); `kind`: `"ticket"`; \}

Defined in: [src/auth/credentials.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/auth/credentials.ts#L30)

Authentication strategy; construction never performs network I/O.

## Union Members

### Type Literal

\{ `credentials`: [`TokenCredentials`](../interfaces/TokenCredentials.md); `kind`: `"token"`; \}

#### credentials

> **credentials**: [`TokenCredentials`](../interfaces/TokenCredentials.md)

Sensitive token configuration.

#### kind

> **kind**: `"token"`

Strategy discriminator.

---

### Type Literal

\{ `credentials`: [`PasswordCredentials`](../interfaces/PasswordCredentials.md); `kind`: `"password"`; \}

#### credentials

> **credentials**: [`PasswordCredentials`](../interfaces/PasswordCredentials.md)

Sensitive password configuration.

#### kind

> **kind**: `"password"`

Strategy discriminator.

---

### Type Literal

\{ `credentials`: [`TicketCredentials`](../interfaces/TicketCredentials.md); `kind`: `"ticket"`; \}

#### credentials

> **credentials**: [`TicketCredentials`](../interfaces/TicketCredentials.md)

Sensitive session configuration.

#### kind

> **kind**: `"ticket"`

Strategy discriminator.
