# Type Alias: FirewallRuleUpdate

> **FirewallRuleUpdate** = [`FirewallRuleMatch`](../interfaces/FirewallRuleMatch.md) & `object`

Defined in: [src/resources/firewall/types.ts:63](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L63)

Partial rule changes; native field removals are separate controls.

## Type Declaration

### action?

> `optional` **action?**: `string`

Updated packet action or group reference.

### direction?

> `optional` **direction?**: `"in"` \| `"out"` \| `"forward"` \| `"group"`

Updated direction, if needed.
