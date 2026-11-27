# Class: FirewallRules

Defined in: [src/resources/firewall/rules.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L53)

Scope-aware firewall rules; no implicit activation, policy change or cluster SDN apply.

## Methods

### create()

> **create**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/rules.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L79)

Explicitly prepends a native rule; native omission leaves new rules disabled. No activation is automatic.

#### Parameters

##### config

[`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(`position`): [`FirewallRule`](FirewallRule.md)

Defined in: [src/resources/firewall/rules.ts:71](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L71)

Creates an inert positional handle; concurrent insertion/reordering can stale it.

#### Parameters

##### position

`number`

#### Returns

[`FirewallRule`](FirewallRule.md)

***

### list()

> **list**(`options?`): `Promise`\<[`FirewallRuleInfo`](../interfaces/FirewallRuleInfo.md)[]\>

Defined in: [src/resources/firewall/rules.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L63)

Lists native rule arrays including positions/digests; there is no native pagination.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallRuleInfo`](../interfaces/FirewallRuleInfo.md)[]\>
