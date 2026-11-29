# Interface: WebhookSettings

Defined in: [src/resources/notifications/types.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L29)

Native webhook endpoint; fields may contain secrets and are hidden by response wrappers.

## Extends

- [`NotificationSettings`](NotificationSettings.md)

## Properties

### body?

> `optional` **body?**: `string`

Defined in: [src/resources/notifications/types.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L33)

Base64-encoded native body template.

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

### header?

> `optional` **header?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L32)

Native name/base64-value compounds; helper notificationValue() constructs them.

***

### method

> **method**: `"post"` \| `"put"` \| `"get"`

Defined in: [src/resources/notifications/types.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L31)

Native lowercase method.

***

### secret?

> `optional` **secret?**: readonly `string`[]

Defined in: [src/resources/notifications/types.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L34)

Sensitive native secret compounds.

***

### url

> **url**: `string`

Defined in: [src/resources/notifications/types.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L30)

Trusted destination URL, never an SDK-owned HTTP request.
