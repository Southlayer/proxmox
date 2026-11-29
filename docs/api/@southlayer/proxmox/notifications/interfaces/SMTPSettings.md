# Interface: SMTPSettings

Defined in: [src/resources/notifications/types.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L19)

Native SMTP endpoint; TLS is the upstream default.

## Extends

- [`SendmailSettings`](SendmailSettings.md)

## Properties

### author?

> `optional` **author?**: `string`

Defined in: [src/resources/notifications/types.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L11)

Sender display author.

#### Inherited from

[`SendmailSettings`](SendmailSettings.md).[`author`](SendmailSettings.md#author)

***

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/notifications/types.ts:3](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L3)

Operator comment; do not put credentials here.

#### Inherited from

[`SendmailSettings`](SendmailSettings.md).[`comment`](SendmailSettings.md#comment)

***

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/notifications/types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L4)

Explicitly disable this endpoint or matcher.

#### Inherited from

[`SendmailSettings`](SendmailSettings.md).[`disable`](SendmailSettings.md#disable)

***

### from-address

> **from-address**: `string`

Defined in: [src/resources/notifications/types.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L26)

Required sender address.

#### Overrides

[`SendmailSettings`](SendmailSettings.md).[`from-address`](SendmailSettings.md#from-address)

***

### mailto?

> `optional` **mailto?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L8)

Literal native recipient addresses or usernames.

#### Inherited from

[`SendmailSettings`](SendmailSettings.md).[`mailto`](SendmailSettings.md#mailto)

***

### mailto-user?

> `optional` **mailto-user?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L9)

Native user identities used as mail recipients.

#### Inherited from

[`SendmailSettings`](SendmailSettings.md).[`mailto-user`](SendmailSettings.md#mailto-user)

***

### mode?

> `optional` **mode?**: `"tls"` \| `"insecure"` \| `"starttls"`

Defined in: [src/resources/notifications/types.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L22)

Explicit transport mode; insecure disables encryption.

***

### password?

> `optional` **password?**: `string`

Defined in: [src/resources/notifications/types.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L25)

Sensitive SMTP password.

***

### port?

> `optional` **port?**: `number`

Defined in: [src/resources/notifications/types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L21)

Destination port; native defaults depend on selected mode.

***

### server

> **server**: `string`

Defined in: [src/resources/notifications/types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L20)

Trusted SMTP server.

***

### username?

> `optional` **username?**: `string`

Defined in: [src/resources/notifications/types.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L24)

Authentication username.
