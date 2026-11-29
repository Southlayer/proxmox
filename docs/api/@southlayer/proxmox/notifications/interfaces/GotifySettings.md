# Interface: GotifySettings

Defined in: [src/resources/notifications/types.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L14)

Native Gotify endpoint; token is a sensitive explicit write.

## Extends

- [`NotificationSettings`](NotificationSettings.md)

## Properties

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

### server

> **server**: `string`

Defined in: [src/resources/notifications/types.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L15)

Trusted Gotify destination URL; may trigger remote traffic when tested.

***

### token

> **token**: `string`

Defined in: [src/resources/notifications/types.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L16)

Sensitive Gotify token, never cached by resource handles.
