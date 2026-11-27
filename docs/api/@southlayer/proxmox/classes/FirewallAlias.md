# Class: FirewallAlias

Defined in: [src/resources/firewall/aliases.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/aliases.ts#L88)

Lazy native alias handle. Rename can affect shared native references and is always explicit.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`FirewallAliasInfo`](../interfaces/FirewallAliasInfo.md)\>

Defined in: [src/resources/firewall/aliases.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/aliases.ts#L97)

Reads native alias data; raw includes future fields.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallAliasInfo`](../interfaces/FirewallAliasInfo.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/aliases.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/aliases.ts#L134)

Explicitly deletes this alias; never performs automatic unrelated cleanup.

#### Parameters

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/aliases.ts:102](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/aliases.ts#L102)

Updates explicit alias fields or renames it using native digest protection.

#### Parameters

##### config

###### cidr?

`string`

Replacement native address.

###### comment?

`string`

One-line comment.

###### rename?

`string`

Explicit replacement name.

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>
