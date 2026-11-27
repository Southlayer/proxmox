# Class: FirewallRuleBuilder

Defined in: [src/resources/firewall/rules.ts:150](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L150)

Pure fluent rule composition with defensive snapshots; no I/O or implicit enablement.

## Constructors

### Constructor

> **new FirewallRuleBuilder**(): `FirewallRuleBuilder`

Defined in: [src/resources/firewall/rules.ts:153](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L153)

Starts a local configuration builder; no firewall is activated.

#### Returns

`FirewallRuleBuilder`

## Methods

### action()

> **action**(`action`): `this`

Defined in: [src/resources/firewall/rules.ts:167](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L167)

Selects the packet action or existing group name.

#### Parameters

##### action

`string`

#### Returns

`this`

---

### build()

> **build**(): [`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)

Defined in: [src/resources/firewall/rules.ts:178](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L178)

Returns a validated independent definition; native resource methods validate scope-specific constraints.

#### Returns

[`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)

---

### direction()

> **direction**(`direction`): `this`

Defined in: [src/resources/firewall/rules.ts:162](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L162)

Selects packet direction or an explicit security-group reference.

#### Parameters

##### direction

`"forward"` \| `"group"` \| `"in"` \| `"out"`

#### Returns

`this`

---

### match()

> **match**(`config`): `this`

Defined in: [src/resources/firewall/rules.ts:172](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L172)

Adds verified match fields; build validates the complete defensive snapshot.

#### Parameters

##### config

`Omit`\<[`FirewallRuleUpdate`](../type-aliases/FirewallRuleUpdate.md), `"direction"` \| `"action"`\>

#### Returns

`this`

---

### from()

> `static` **from**(`config`): `FirewallRuleBuilder`

Defined in: [src/resources/firewall/rules.ts:155](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L155)

Copies an existing reusable definition without retaining caller-owned mutable state.

#### Parameters

##### config

[`FirewallRuleConfiguration`](../type-aliases/FirewallRuleConfiguration.md)

#### Returns

`FirewallRuleBuilder`
