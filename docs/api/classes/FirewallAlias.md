# Class: FirewallAlias

Defined in: [src/resources/firewall/aliases.ts:86](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L86)

Lazy native alias handle. Rename can affect shared native references and is always explicit.

## Constructors

### Constructor

> **new FirewallAlias**(`scope`, `path`): `FirewallAlias`

Defined in: [src/resources/firewall/aliases.ts:88](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L88)

Retains a parent-validated identity without querying it.

#### Parameters

##### scope

`NetworkScope`

##### path

readonly `string`[]

#### Returns

`FirewallAlias`

## Methods

### config()

> **config**(`options?`): `Promise`\<[`FirewallAliasInfo`](../interfaces/FirewallAliasInfo.md)\>

Defined in: [src/resources/firewall/aliases.ts:93](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L93)

Reads native alias data; raw includes future fields.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallAliasInfo`](../interfaces/FirewallAliasInfo.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/aliases.ts:130](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L130)

Explicitly deletes this alias; never performs automatic unrelated cleanup.

#### Parameters

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/aliases.ts:98](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L98)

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
