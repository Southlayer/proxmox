# Class: RealmDefinitions

Defined in: [src/resources/access/realms.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L38)

Native realm definition CRUD; no implicit synchronization or permission grants.

## Methods

### configure()

> **configure**(`realm`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/realms.ts:91](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L91)

Updates native plugin fields without changing plugin type or running a directory sync.

#### Parameters

##### realm

`string`

##### config

[`RealmConfig`](../type-aliases/RealmConfig.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### create()

> **create**(`realm`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/realms.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L59)

Creates a verified plugin configuration; requires Realm.Allocate on /access/realm.

#### Parameters

##### realm

`string`

##### config

[`RealmConfig`](../type-aliases/RealmConfig.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`realm`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/realms.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L108)

Deletes a realm explicitly; built-in realm restrictions remain enforced upstream.

#### Parameters

##### realm

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### info()

> **info**(`realm`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/access/realms.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L49)

Reads realm metadata; treat returned configuration as sensitive.

#### Parameters

##### realm

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### list()

> **list**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>[]\>

Defined in: [src/resources/access/realms.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/realms.ts#L42)

Lists native configured realms.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
