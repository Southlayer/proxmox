# Class: FirewallRule

Defined in: [src/resources/firewall/rules.ts:92](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L92)

Positional native rule handle; digest protection is strongly recommended for every mutation.

## Constructors

### Constructor

> **new FirewallRule**(`scope`, `path`, `kind`): `FirewallRule`

Defined in: [src/resources/firewall/rules.ts:94](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L94)

Retains a validated parent-generated position without reading configuration.

#### Parameters

##### scope

`NetworkScope`

##### path

readonly `string`[]

##### kind

[`FirewallScope`](../type-aliases/FirewallScope.md)

#### Returns

`FirewallRule`

## Methods

### config()

> **config**(`options?`): `Promise`\<[`FirewallRuleInfo`](../interfaces/FirewallRuleInfo.md)\>

Defined in: [src/resources/firewall/rules.ts:100](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L100)

Reads native rule details and digest; does not infer rule effectiveness/backend support.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallRuleInfo`](../interfaces/FirewallRuleInfo.md)\>

---

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/rules.ts:136](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L136)

Explicitly deletes the current positional rule; use its digest to prevent concurrent misidentification.

#### Parameters

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

---

### move()

> **move**(`position`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/rules.ts:121](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L121)

Reorders only this rule. Native moveto ignores other fields, so the SDK does not combine updates.

#### Parameters

##### position

`number`

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

---

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/rules.ts:105](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/rules.ts#L105)

Explicitly changes match/action/enablement fields with optional native digest/removal controls.

#### Parameters

##### config

[`FirewallRuleUpdate`](../type-aliases/FirewallRuleUpdate.md)

##### options?

[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
