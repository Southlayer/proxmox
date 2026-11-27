# Type Alias: FirewallRuleConfiguration

> **FirewallRuleConfiguration** = [`FirewallRuleMatch`](../interfaces/FirewallRuleMatch.md) & (\{ `action`: [`FirewallAction`](FirewallAction.md); `direction`: `"in"` \| `"out"` \| `"forward"`; \} \| \{ `action`: `string`; `direction`: `"group"`; \})

Defined in: [src/resources/firewall/types.ts:50](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L50)

Explicit packet rule or reusable group reference.
