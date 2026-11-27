# Class: FirewallRule

Defined in: [src/resources/firewall/rules.ts:94](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L94)

Positional native rule handle; digest protection is strongly recommended for every mutation.

## Methods

### config()

> **config**(`options?`): `Promise`\<[`FirewallRuleInfo`](../interfaces/FirewallRuleInfo.md)\>

Defined in: [src/resources/firewall/rules.ts:104](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L104)

Reads native rule details and digest; does not infer rule effectiveness/backend support.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`FirewallRuleInfo`](../interfaces/FirewallRuleInfo.md)\>

***

### delete()

> **delete**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/rules.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L140)

Explicitly deletes the current positional rule; use its digest to prevent concurrent misidentification.

#### Parameters

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

***

### move()

> **move**(`position`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/rules.ts:125](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L125)

Reorders only this rule. Native moveto ignores other fields, so the SDK does not combine updates.

#### Parameters

##### position

`number`

##### options?

`Omit`\<[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md), `"delete"`\> = `{}`

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<`void`\>

Defined in: [src/resources/firewall/rules.ts:109](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/rules.ts#L109)

Explicitly changes match/action/enablement fields with optional native digest/removal controls.

#### Parameters

##### config

[`FirewallRuleUpdate`](../type-aliases/FirewallRuleUpdate.md)

##### options?

[`FirewallWriteOptions`](../interfaces/FirewallWriteOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
