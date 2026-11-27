# Class: FirewallRules

Defined in: [src/resources/firewall/rules.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L53)

Scope-aware firewall rules; no implicit activation, policy change or cluster SDN apply.

## Constructors

### Constructor

> **new FirewallRules**(`scope`, `path`, `kind`): `FirewallRules`

Defined in: [src/resources/firewall/rules.ts:55](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L55)

Retains native path and capabilities without reading or allocating rule handles.

#### Parameters

##### scope

`NetworkScope`

##### path

readonly `string`[]

##### kind

[`FirewallScope`](../type-aliases/FirewallScope.md)

#### Returns

`FirewallRules`

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/rules.ts:77](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L77)

Explicitly prepends a native rule; native omission leaves new rules disabled. No activation is automatic.

#### Parameters

##### config

[`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

---

### get()

> **get**(`position`): [`FirewallRule`](FirewallRule.md)

Defined in: [src/resources/firewall/rules.ts:69](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L69)

Creates an inert positional handle; concurrent insertion/reordering can stale it.

#### Parameters

##### position

`number`

#### Returns

[`FirewallRule`](FirewallRule.md)

---

### list()

> **list**(`options?`): `Promise`\<[`FirewallRuleInfo`](../interfaces/FirewallRuleInfo.md)[]\>

Defined in: [src/resources/firewall/rules.ts:61](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L61)

Lists native rule arrays including positions/digests; there is no native pagination.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallRuleInfo`](../interfaces/FirewallRuleInfo.md)[]\>
