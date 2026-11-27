# Class: Firewall

Defined in: [src/resources/firewall/firewall.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L37)

Scope-aware native firewall; no activation, apply, guest mutation or background polling is implicit.

## Constructors

### Constructor

> **new Firewall**(`scope`, `path?`, `kind?`): `Firewall`

Defined in: [src/resources/firewall/firewall.ts:87](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L87)

Retains existing authenticated scope and a native resource path without requests.

#### Parameters

##### scope

`NetworkScope`

##### path?

readonly `string`[] = `...`

##### kind?

[`FirewallScope`](../type-aliases/FirewallScope.md) = `"datacenter"`

#### Returns

`Firewall`

## Accessors

### aliases

#### Get Signature

> **get** **aliases**(): [`FirewallAliases`](FirewallAliases.md)

Defined in: [src/resources/firewall/firewall.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L60)

Native aliases exist at datacenter and VM scopes only.

##### Returns

[`FirewallAliases`](FirewallAliases.md)

---

### ipSets

#### Get Signature

> **get** **ipSets**(): [`FirewallIPSets`](FirewallIPSets.md)

Defined in: [src/resources/firewall/firewall.ts:70](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L70)

Native IP sets exist at datacenter and VM scopes only, not invented for nodes or VNets.

##### Returns

[`FirewallIPSets`](FirewallIPSets.md)

---

### options

#### Get Signature

> **get** **options**(): [`FirewallOptions`](FirewallOptions.md)

Defined in: [src/resources/firewall/firewall.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L52)

Lazy native options; update never adds activation or default policy fields automatically.

##### Returns

[`FirewallOptions`](FirewallOptions.md)

---

### rules

#### Get Signature

> **get** **rules**(): [`FirewallRules`](FirewallRules.md)

Defined in: [src/resources/firewall/firewall.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L44)

Lazy native rules with verified direction/interface restrictions for this scope.

##### Returns

[`FirewallRules`](FirewallRules.md)

---

### securityGroups

#### Get Signature

> **get** **securityGroups**(): [`FirewallSecurityGroups`](FirewallSecurityGroups.md)

Defined in: [src/resources/firewall/firewall.ts:80](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L80)

Native reusable groups are shared datacenter resources, never tenant-isolated SDK objects.

##### Returns

[`FirewallSecurityGroups`](FirewallSecurityGroups.md)

## Methods

### macros()

> **macros**(`options?`): `Promise`\<[`FirewallMacro`](../interfaces/FirewallMacro.md)[]\>

Defined in: [src/resources/firewall/firewall.ts:97](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L97)

Lists native predefined macros on demand; macro selection never activates firewall rules.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallMacro`](../interfaces/FirewallMacro.md)[]\>

---

### references()

> **references**(`options?`): `Promise`\<`Readonly`\<`Record`\<`string`, `unknown`\>\>[]\>

Defined in: [src/resources/firewall/firewall.ts:108](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/firewall.ts#L108)

Reads native reference discovery, preserving scope-specific alias/IP-set evidence.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Readonly`\<`Record`\<`string`, `unknown`\>\>[]\>
