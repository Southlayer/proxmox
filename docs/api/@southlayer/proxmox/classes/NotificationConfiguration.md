# Class: NotificationConfiguration

Defined in: [src/resources/notifications/entries.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L11)

Sensitive native configuration: automatic logging/JSON never includes webhook or credential fields.

## Methods

### close()

> **close**(): `void`

Defined in: [src/resources/notifications/entries.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L25)

Drops local references; does not revoke native endpoint credentials.

#### Returns

`void`

***

### configuration()

> **configuration**(): `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/notifications/entries.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L18)

Returns a sensitive defensive snapshot only through explicit caller action.

#### Returns

`Readonly`\<`Record`\<`string`, `unknown`\>\>

***

### toJSON()

> **toJSON**(): `object`

Defined in: [src/resources/notifications/entries.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/notifications/entries.ts#L29)

Safe automatic JSON output.

#### Returns

`object`

##### sensitive

> **sensitive**: `boolean` = `true`
