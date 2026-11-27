# Variable: auth

> `const` **auth**: `object`

Defined in: [src/auth/credentials.ts:87](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/auth/credentials.ts#L87)

Credential configuration constructors; return independent snapshots with no I/O.

## Type Declaration

### password()

> **password**(`credentials`): [`Authentication`](../type-aliases/Authentication.md)

Configures lazy password authentication for the specified realm.

#### Parameters

##### credentials

[`PasswordCredentials`](../interfaces/PasswordCredentials.md)

Identity and password; no login happens here.

#### Returns

[`Authentication`](../type-aliases/Authentication.md)

Validated snapshot containing the password.

#### Throws

For invalid runtime input.

### ticket()

> **ticket**(`credentials`): [`Authentication`](../type-aliases/Authentication.md)

Uses an existing ticket, optionally renewing it on demand.

#### Parameters

##### credentials

[`TicketCredentials`](../interfaces/TicketCredentials.md)

Ticket, write CSRF token and optional expiry/renewal identity.

#### Returns

[`Authentication`](../type-aliases/Authentication.md)

Validated session snapshot containing sensitive credentials.

#### Throws

For challenge tickets or malformed values.

### token()

> **token**(`credentials`): [`Authentication`](../type-aliases/Authentication.md)

Configures API token authentication without requesting a ticket.

#### Parameters

##### credentials

[`TokenCredentials`](../interfaces/TokenCredentials.md)

Fully qualified token ID and secret.

#### Returns

[`Authentication`](../type-aliases/Authentication.md)

Validated token configuration. The returned object contains secrets.

#### Throws

For invalid runtime credentials.

#### Example

```ts
auth.token({ id: 'sdk@pve!automation', secret: tokenSecret });
```
