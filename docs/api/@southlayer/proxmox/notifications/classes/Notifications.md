# Class: Notifications

Defined in: [src/resources/notifications/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L29)

Explicit native targets, endpoints and routing matchers.

## Properties

### gotify

> `readonly` **gotify**: [`NotificationEntries`](NotificationEntries.md)\<[`GotifySettings`](../interfaces/GotifySettings.md)\>

Defined in: [src/resources/notifications/index.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L31)

Native Gotify endpoints.

***

### matchers

> `readonly` **matchers**: [`NotificationEntries`](NotificationEntries.md)\<[`MatcherSettings`](../interfaces/MatcherSettings.md)\>

Defined in: [src/resources/notifications/index.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L34)

Native notification routing matchers.

***

### sendmail

> `readonly` **sendmail**: [`NotificationEntries`](NotificationEntries.md)\<[`SendmailSettings`](../interfaces/SendmailSettings.md)\>

Defined in: [src/resources/notifications/index.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L30)

Native sendmail endpoints.

***

### smtp

> `readonly` **smtp**: [`NotificationEntries`](NotificationEntries.md)\<[`SMTPSettings`](../interfaces/SMTPSettings.md)\>

Defined in: [src/resources/notifications/index.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L32)

Native SMTP endpoints.

***

### webhook

> `readonly` **webhook**: [`NotificationEntries`](NotificationEntries.md)\<[`WebhookSettings`](../interfaces/WebhookSettings.md)\>

Defined in: [src/resources/notifications/index.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L33)

Native webhook endpoints.

## Methods

### fields()

> **fields**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/notifications/index.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L108)

Lists native matcher metadata fields without inventing event types.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### targets()

> **targets**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/notifications/index.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L93)

Lists native target summaries; does not expose backend configuration.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### test()

> **test**(`name`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/notifications/index.ts:100](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/index.ts#L100)

Explicitly sends a native test notification; acknowledgement does not prove recipient delivery.

#### Parameters

##### name

`string`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>
