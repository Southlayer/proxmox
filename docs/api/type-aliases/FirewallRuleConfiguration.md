# Type Alias: FirewallRuleConfiguration

> **FirewallRuleConfiguration** = [`FirewallRuleMatch`](../interfaces/FirewallRuleMatch.md) & (\{ `action`: [`FirewallAction`](FirewallAction.md); `direction`: `"in"` \| `"out"` \| `"forward"`; \} \| \{ `action`: `string`; `direction`: `"group"`; \})

Defined in: [src/resources/firewall/types.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/firewall/types.ts#L50)

Explicit packet rule or reusable group reference.
