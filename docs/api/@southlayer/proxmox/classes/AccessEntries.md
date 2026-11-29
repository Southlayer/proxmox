# Class: AccessEntries\<Config, Update\>

Defined in: [src/resources/access/entries.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L21)

Shared collection mechanics for native groups and roles with endpoint-specific schemas.

## Type Parameters

### Config

`Config` *extends* `object`

### Update

`Update` *extends* `object` = `Config`

## Methods

### configure()

> **configure**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/entries.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L66)

Replaces specified native fields; role append semantics must be selected explicitly.

#### Parameters

##### id

`string`

##### config

`Update`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### create()

> **create**(`id`, `config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/access/entries.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L51)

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

Defined in: [src/resources/access/entries.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L86)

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

Defined in: [src/resources/access/entries.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L41)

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

Defined in: [src/resources/access/entries.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/access/entries.ts#L34)

Lists ACL-visible native entries; no authorization-independent existence guarantee.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>[]\>
