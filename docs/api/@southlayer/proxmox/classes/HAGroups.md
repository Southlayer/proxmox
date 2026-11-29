# Class: HAGroups

Defined in: [src/resources/ha/groups.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/groups.ts#L20)

Native legacy group lifecycle; never automatically converts groups to rules.

## Methods

### configure()

> **configure**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/groups.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/groups.ts#L57)

Updates group policy with optional native optimistic concurrency.

#### Parameters

##### id

`string`

##### config

[`HAGroupConfig`](../interfaces/HAGroupConfig.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### create()

> **create**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/groups.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/groups.ts#L41)

Creates legacy group policy; requires Sys.Console on /.

#### Parameters

##### id

`string`

##### config

[`HAGroupConfig`](../interfaces/HAGroupConfig.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`id`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/ha/groups.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/groups.ts#L75)

Deletes only the group definition, never guests or storage.

#### Parameters

##### id

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`id`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ha/groups.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/groups.ts#L31)

Reads native group policy and digest.

#### Parameters

##### id

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/ha/groups.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/groups.ts#L24)

Lists legacy groups; requires Sys.Audit on /.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
