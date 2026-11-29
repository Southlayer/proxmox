# Class: AccessEntries\<Config\>

Defined in: [src/resources/access/entries.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L21)

Shared collection mechanics for native groups and roles with endpoint-specific schemas.

## Type Parameters

### Config

`Config` *extends* `object`

## Methods

### configure()

> **configure**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/entries.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L62)

Replaces specified native fields; role append semantics must be selected explicitly.

#### Parameters

##### id

`string`

##### config

`Config`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### create()

> **create**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/entries.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L47)

Creates native configuration explicitly; never grants ACLs implicitly.

#### Parameters

##### id

`string`

##### config

`Config`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`id`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/entries.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L74)

Deletes native configuration, subject to server permissions and in-use restrictions.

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

Defined in: [src/resources/access/entries.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L37)

Reads one native entry; preserves unrecognized fields as unknown.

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

Defined in: [src/resources/access/entries.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L30)

Lists ACL-visible native entries; no authorization-independent existence guarantee.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
