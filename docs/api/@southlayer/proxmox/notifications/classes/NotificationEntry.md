# Class: NotificationEntry\<Config\>

Defined in: [src/resources/notifications/entries.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L81)

Existing native endpoint/matcher with explicit remote mutations.

## Type Parameters

### Config

`Config` *extends* `object`

## Methods

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/notifications/entries.ts:95](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L95)

Updates only supplied fields; deletion and digest controls are explicit.

#### Parameters

##### config

`Partial`\<`Config`\> & [`NotificationUpdate`](../interfaces/NotificationUpdate.md)

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/notifications/entries.ts:105](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L105)

Deletes configuration, never external messages or monitoring history.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`options?`): `Promise`\<[`NotificationConfiguration`](../../classes/NotificationConfiguration.md)\>

Defined in: [src/resources/notifications/entries.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L89)

Reads sensitive native settings, hidden from automatic inspection.

#### Parameters

##### options?

[`ReadOptions`](../../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`NotificationConfiguration`](../../classes/NotificationConfiguration.md)\>
