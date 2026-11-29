# Class: Users

Defined in: src/resources/access/users.ts:136

Native user collection; membership is changed through explicit user configuration.

## Methods

### configure()

> **configure**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: src/resources/access/users.ts:184

Updates membership and metadata; append=true adds groups rather than replacing them.

#### Parameters

##### id

`string`

##### config

[`UserConfig`](../interfaces/UserConfig.md) & `object`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### create()

> **create**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: src/resources/access/users.ts:159

Creates a user with optional initial password; native realm and group permissions apply.

#### Parameters

##### id

`string`

##### config

[`UserConfig`](../interfaces/UserConfig.md) & `object`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`id`, `options?`): `Promise`\<`unknown`\>

Defined in: src/resources/access/users.ts:203

Deletes a user explicitly; PAM OS accounts are governed by native realm semantics.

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

Defined in: src/resources/access/users.ts:147

Reads user configuration.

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

Defined in: src/resources/access/users.ts:140

Lists ACL-visible users; no secrets are requested.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### password()

> **password**(`id`, `password`, `options?`): `Promise`\<`unknown`\>

Defined in: src/resources/access/users.ts:208

Changes password through the native realm operation. API tokens cannot perform this operation upstream.

#### Parameters

##### id

`string`

##### password

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### tokens()

> **tokens**(`id`): [`UserTokens`](UserTokens.md)

Defined in: src/resources/access/users.ts:155

Returns inert per-user token access.

#### Parameters

##### id

`string`

#### Returns

[`UserTokens`](UserTokens.md)
