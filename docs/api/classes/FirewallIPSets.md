# Class: FirewallIPSets

Defined in: [src/resources/firewall/ipsets.ts:65](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L65)

Native IP-set collection; available only at datacenter and guest scopes.

## Constructors

### Constructor

> **new FirewallIPSets**(`scope`, `path`): `FirewallIPSets`

Defined in: [src/resources/firewall/ipsets.ts:67](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L67)

Retains scope-checked native parent path without discovery.

#### Parameters

##### scope

`NetworkScope`

##### path

readonly `string`[]

#### Returns

`FirewallIPSets`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<[`FirewallIPSet`](FirewallIPSet.md)\>

Defined in: [src/resources/firewall/ipsets.ts:84](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L84)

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

---

### get()

> **get**(`name`): [`FirewallIPSet`](FirewallIPSet.md)

Defined in: [src/resources/firewall/ipsets.ts:80](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L80)

Returns a lazy set handle, validating its native identifier.

#### Parameters

##### name

`string`

#### Returns

[`FirewallIPSet`](FirewallIPSet.md)

---

### list()

> **list**(`options?`): `Promise`\<[`FirewallIPSetInfo`](../interfaces/FirewallIPSetInfo.md)[]\>

Defined in: [src/resources/firewall/ipsets.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/ipsets.ts#L72)

Lists native sets; no independent SDK membership database exists.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallIPSetInfo`](../interfaces/FirewallIPSetInfo.md)[]\>
