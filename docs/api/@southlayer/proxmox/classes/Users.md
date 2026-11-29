# Class: Users

Defined in: [src/resources/access/users.ts:136](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L136)

Native user collection; membership is changed through explicit user configuration.

## Methods

### configure()

> **configure**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/users.ts:184](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L184)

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

Defined in: [src/resources/access/users.ts:159](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L159)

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

Defined in: [src/resources/access/users.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L203)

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

Defined in: [src/resources/access/users.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L147)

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

Defined in: [src/resources/access/users.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L140)

Lists ACL-visible users; no secrets are requested.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>

***

### password()

> **password**(`id`, `password`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/users.ts:208](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L208)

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

Defined in: [src/resources/access/users.ts:155](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/users.ts#L155)

Returns inert per-user token access.

#### Parameters

##### id

`string`

#### Returns

[`UserTokens`](UserTokens.md)
