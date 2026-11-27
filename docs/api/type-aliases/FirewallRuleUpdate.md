# Type Alias: FirewallRuleUpdate

> **FirewallRuleUpdate** = [`FirewallRuleMatch`](../interfaces/FirewallRuleMatch.md) & `object`

Defined in: [src/resources/firewall/types.ts:63](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L63)

Partial rule changes; native field removals are separate controls.

## Type Declaration

### action?

> `optional` **action?**: `string`

Updated packet action or group reference.

### direction?

> `optional` **direction?**: `"in"` \| `"out"` \| `"forward"` \| `"group"`

Updated direction, if needed.
