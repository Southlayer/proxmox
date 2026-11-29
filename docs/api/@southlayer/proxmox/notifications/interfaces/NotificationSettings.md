# Interface: NotificationSettings

Defined in: [src/resources/notifications/types.ts:2](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L2)

Shared native notification configuration.

## Extended by

- [`SendmailSettings`](SendmailSettings.md)
- [`GotifySettings`](GotifySettings.md)
- [`WebhookSettings`](WebhookSettings.md)
- [`MatcherSettings`](MatcherSettings.md)

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/notifications/types.ts:3](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L3)

Operator comment; do not put credentials here.

***

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/notifications/types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/types.ts#L4)

Explicitly disable this endpoint or matcher.
