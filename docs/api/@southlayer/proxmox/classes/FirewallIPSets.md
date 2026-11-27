# Class: FirewallIPSets

Defined in: [src/resources/firewall/ipsets.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L65)

Native IP-set collection; available only at datacenter and guest scopes.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`FirewallIPSet`](FirewallIPSet.md)\>

Defined in: [src/resources/firewall/ipsets.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L86)

Explicitly creates a native set without adding entries, rules or enablement.

#### Parameters

##### config

###### comment?

`string`

One-line comment.

###### name

`string`

Set name.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallIPSet`](FirewallIPSet.md)\>

***

### get()

> **get**(`name`): [`FirewallIPSet`](FirewallIPSet.md)

Defined in: [src/resources/firewall/ipsets.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L82)

Returns a lazy set handle, validating its native identifier.

#### Parameters

##### name

`string`

#### Returns

[`FirewallIPSet`](FirewallIPSet.md)

***

### list()

> **list**(`options?`): `Promise`\<[`FirewallIPSetInfo`](../interfaces/FirewallIPSetInfo.md)[]\>

Defined in: [src/resources/firewall/ipsets.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/ipsets.ts#L74)

Lists native sets; no independent SDK membership database exists.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallIPSetInfo`](../interfaces/FirewallIPSetInfo.md)[]\>
