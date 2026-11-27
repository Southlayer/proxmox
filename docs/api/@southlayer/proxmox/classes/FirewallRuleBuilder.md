# Class: FirewallRuleBuilder

Defined in: [src/resources/firewall/rules.ts:154](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L154)

Pure fluent rule composition with defensive snapshots; no I/O or implicit enablement.

## Constructors

### Constructor

> **new FirewallRuleBuilder**(): `FirewallRuleBuilder`

Defined in: [src/resources/firewall/rules.ts:157](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L157)

Starts a local configuration builder; no firewall is activated.

#### Returns

`FirewallRuleBuilder`

## Methods

### action()

> **action**(`action`): `this`

Defined in: [src/resources/firewall/rules.ts:171](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L171)

Selects the packet action or existing group name.

#### Parameters

##### action

`string`

#### Returns

`this`

***

### build()

> **build**(): [`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)

Defined in: [src/resources/firewall/rules.ts:182](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L182)

Returns a validated independent definition; native resource methods validate scope-specific constraints.

#### Returns

[`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)

***

### direction()

> **direction**(`direction`): `this`

Defined in: [src/resources/firewall/rules.ts:166](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L166)

Selects packet direction or an explicit security-group reference.

#### Parameters

##### direction

`"forward"` \| `"group"` \| `"in"` \| `"out"`

#### Returns

`this`

***

### match()

> **match**(`config`): `this`

Defined in: [src/resources/firewall/rules.ts:176](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L176)

Adds verified match fields; build validates the complete defensive snapshot.

#### Parameters

##### config

`Omit`\<[`FirewallRuleUpdate`](../type-aliases/FirewallRuleUpdate.md), `"direction"` \| `"action"`\>

#### Returns

`this`

***

### from()

> `static` **from**(`config`): `FirewallRuleBuilder`

Defined in: [src/resources/firewall/rules.ts:159](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L159)

Copies an existing reusable definition without retaining caller-owned mutable state.

#### Parameters

##### config

[`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)

#### Returns

`FirewallRuleBuilder`
