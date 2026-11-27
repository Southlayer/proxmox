# Type Alias: FirewallRuleConfiguration

> **FirewallRuleConfiguration** = [`FirewallRuleMatch`](../interfaces/FirewallRuleMatch.md) & (\{ `action`: [`FirewallAction`](FirewallAction.md); `direction`: `"in"` \| `"out"` \| `"forward"`; \} \| \{ `action`: `string`; `direction`: `"group"`; \})

Defined in: [src/resources/firewall/types.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/firewall/types.ts#L50)

Explicit packet rule or reusable group reference.
