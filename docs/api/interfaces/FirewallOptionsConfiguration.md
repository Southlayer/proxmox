# Interface: FirewallOptionsConfiguration

Defined in: [src/resources/firewall/types.ts:90](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L90)

Scope-sensitive native options. Unsupported fields fail before dispatch, not silently ignored.

## Properties

### dhcp?

> `optional` **dhcp?**: `boolean`

Defined in: [src/resources/firewall/types.ts:104](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L104)

Guest DHCP permission.

***

### ebtables?

> `optional` **ebtables?**: `boolean`

Defined in: [src/resources/firewall/types.ts:110](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L110)

Datacenter ebtables permission.

***

### enable?

> `optional` **enable?**: `boolean`

Defined in: [src/resources/firewall/types.ts:92](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L92)

Explicit firewall activation/deactivation; never inserted automatically.

***

### ipfilter?

> `optional` **ipfilter?**: `boolean`

Defined in: [src/resources/firewall/types.ts:102](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L102)

Guest IP anti-spoof filtering.

***

### log\_level\_forward?

> `optional` **log\_level\_forward?**: [`FirewallLogLevel`](../type-aliases/FirewallLogLevel.md)

Defined in: [src/resources/firewall/types.ts:118](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L118)

Native forwarded packet log severity.

***

### log\_level\_in?

> `optional` **log\_level\_in?**: [`FirewallLogLevel`](../type-aliases/FirewallLogLevel.md)

Defined in: [src/resources/firewall/types.ts:114](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L114)

Native incoming packet log severity.

***

### log\_level\_out?

> `optional` **log\_level\_out?**: [`FirewallLogLevel`](../type-aliases/FirewallLogLevel.md)

Defined in: [src/resources/firewall/types.ts:116](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L116)

Native outgoing packet log severity.

***

### macfilter?

> `optional` **macfilter?**: `boolean`

Defined in: [src/resources/firewall/types.ts:100](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L100)

Guest MAC filtering.

***

### ndp?

> `optional` **ndp?**: `boolean`

Defined in: [src/resources/firewall/types.ts:106](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L106)

Native Neighbor Discovery permission, VM/node scopes.

***

### nftables?

> `optional` **nftables?**: `boolean`

Defined in: [src/resources/firewall/types.ts:112](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L112)

Explicit node nftables backend selection.

***

### policy\_forward?

> `optional` **policy\_forward?**: `"ACCEPT"` \| `"DROP"`

Defined in: [src/resources/firewall/types.ts:98](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L98)

Native forward policy, datacenter/VNet only.

***

### policy\_in?

> `optional` **policy\_in?**: [`FirewallAction`](../type-aliases/FirewallAction.md)

Defined in: [src/resources/firewall/types.ts:94](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L94)

Native inbound default policy; not supported by node/VNet options.

***

### policy\_out?

> `optional` **policy\_out?**: [`FirewallAction`](../type-aliases/FirewallAction.md)

Defined in: [src/resources/firewall/types.ts:96](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L96)

Native outbound default policy; not supported by node/VNet options.

***

### radv?

> `optional` **radv?**: `boolean`

Defined in: [src/resources/firewall/types.ts:108](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L108)

Guest Router Advertisement permission.
