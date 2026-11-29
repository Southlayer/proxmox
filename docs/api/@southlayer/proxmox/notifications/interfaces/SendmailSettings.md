# Interface: SendmailSettings

Defined in: [src/resources/notifications/types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L7)

Native sendmail recipients and optional author metadata.

## Extends

- [`NotificationSettings`](NotificationSettings.md)

## Extended by

- [`SMTPSettings`](SMTPSettings.md)

## Properties

### author?

> `optional` **author?**: `string`

Defined in: [src/resources/notifications/types.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L11)

Sender display author.

***

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/notifications/types.ts:3](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L3)

Operator comment; do not put credentials here.

#### Inherited from

[`NotificationSettings`](NotificationSettings.md).[`comment`](NotificationSettings.md#comment)

***

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/notifications/types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L4)

Explicitly disable this endpoint or matcher.

#### Inherited from

[`NotificationSettings`](NotificationSettings.md).[`disable`](NotificationSettings.md#disable)

***

### from-address?

> `optional` **from-address?**: `string`

Defined in: [src/resources/notifications/types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L10)

Sender address.

***

### mailto?

> `optional` **mailto?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L8)

Literal native recipient addresses or usernames.

***

### mailto-user?

> `optional` **mailto-user?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L9)

Native user identities used as mail recipients.
