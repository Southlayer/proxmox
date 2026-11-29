# Class: UserTokens

Defined in: [src/resources/access/users.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L50)

Native per-user token administration.

## Methods

### configure()

> **configure**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/users.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L111)

Changes expiry/separation/description; never rotates the secret implicitly.

#### Parameters

##### id

`string`

##### config

[`TokenConfig`](../interfaces/TokenConfig.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### create()

> **create**(`id`, `config?`, `options?`): `Promise`\<[`CreatedToken`](CreatedToken.md)\>

Defined in: [src/resources/access/users.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L66)

Creates a token once; privilege separation defaults true. No ACL is automatically assigned.

#### Parameters

##### id

`string`

##### config?

[`TokenConfig`](../interfaces/TokenConfig.md) = `{}`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CreatedToken`](CreatedToken.md)\>

***

### delete()

> **delete**(`id`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/users.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L127)

Revokes a token explicitly.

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

Defined in: [src/resources/access/users.ts:98](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L98)

Reads metadata for a known token ID.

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

Defined in: [src/resources/access/users.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L59)

Lists token metadata only, never existing secret values.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
