# Class: FirewallAliases

Defined in: [src/resources/firewall/aliases.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/aliases.ts#L43)

Alias list and mutations, available only at datacenter and guest scopes.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`FirewallAlias`](FirewallAlias.md)\>

Defined in: [src/resources/firewall/aliases.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/aliases.ts#L64)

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

Defined in: [src/resources/firewall/aliases.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/aliases.ts#L60)

Returns an inert alias handle; native existence is checked only on request.

#### Parameters

##### name

`string`

#### Returns

[`FirewallAlias`](FirewallAlias.md)

***

### list()

> **list**(`options?`): `Promise`\<[`FirewallAliasInfo`](../interfaces/FirewallAliasInfo.md)[]\>

Defined in: [src/resources/firewall/aliases.ts:52](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/aliases.ts#L52)

Lists native aliases and optional list digests, with no fabricated pagination.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallAliasInfo`](../interfaces/FirewallAliasInfo.md)[]\>
