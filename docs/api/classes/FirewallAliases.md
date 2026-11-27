# Class: FirewallAliases

Defined in: [src/resources/firewall/aliases.ts:43](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L43)

Alias list and mutations, available only at datacenter and guest scopes.

## Constructors

### Constructor

> **new FirewallAliases**(`scope`, `path`): `FirewallAliases`

Defined in: [src/resources/firewall/aliases.ts:45](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L45)

Retains an already scope-checked native collection path.

#### Parameters

##### scope

`NetworkScope`

##### path

readonly `string`[]

#### Returns

`FirewallAliases`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`FirewallAlias`](FirewallAlias.md)\>

Defined in: [src/resources/firewall/aliases.ts:62](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L62)

Explicitly creates an alias without activating firewall rules or policies.

#### Parameters

##### config

###### cidr

`string`

IP or canonical network CIDR.

###### comment?

`string`

One-line comment.

###### name

`string`

Native alias name.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallAlias`](FirewallAlias.md)\>

***

### get()

> **get**(`name`): [`FirewallAlias`](FirewallAlias.md)

Defined in: [src/resources/firewall/aliases.ts:58](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L58)

Returns an inert alias handle; native existence is checked only on request.

#### Parameters

##### name

`string`

#### Returns

[`FirewallAlias`](FirewallAlias.md)

***

### list()

> **list**(`options?`): `Promise`\<[`FirewallAliasInfo`](../interfaces/FirewallAliasInfo.md)[]\>

Defined in: [src/resources/firewall/aliases.ts:50](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/aliases.ts#L50)

Lists native aliases and optional list digests, with no fabricated pagination.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallAliasInfo`](../interfaces/FirewallAliasInfo.md)[]\>
