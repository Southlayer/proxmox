# Class: NotificationEntries\<Config\>

Defined in: [src/resources/notifications/entries.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L45)

Native notification collection with schema-specific typed writes.

## Type Parameters

### Config

`Config` *extends* `object`

## Methods

### create()

> **create**(`name`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/notifications/entries.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L65)

Explicitly creates native endpoint/matcher configuration; does not send a test notification.

#### Parameters

##### name

`string`

##### config

`Config`

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### get()

> **get**(`name`): [`NotificationEntry`](NotificationEntry.md)\<`Config`\>

Defined in: [src/resources/notifications/entries.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L60)

Creates an inert configuration handle.

#### Parameters

##### name

`string`

#### Returns

[`NotificationEntry`](NotificationEntry.md)\<`Config`\>

***

### list()

> **list**(`options?`): `Promise`\<[`NotificationConfiguration`](../../classes/NotificationConfiguration.md)[]\>

Defined in: [src/resources/notifications/entries.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L53)

Lists sensitive configuration wrappers; requires native mapping audit permissions.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`NotificationConfiguration`](../../classes/NotificationConfiguration.md)[]\>
