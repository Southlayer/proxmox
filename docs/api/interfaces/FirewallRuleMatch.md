# Interface: FirewallRuleMatch

Defined in: [src/resources/firewall/types.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L25)

Rule match fields; omission means native policy rather than an SDK-invented default.

## Properties

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/firewall/types.ts:39](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L39)

Optional one-line administrative comment.

***

### destination?

> `optional` **destination?**: `string`

Defined in: [src/resources/firewall/types.ts:31](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L31)

Native destination specification.

***

### destinationPort?

> `optional` **destinationPort?**: `string`

Defined in: [src/resources/firewall/types.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L33)

Native port/service/range list, e.g. 443 or 8000:8010.

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/resources/firewall/types.ts:37](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L37)

Explicit enablement. Omitted native newly-created rules remain disabled.

***

### icmpType?

> `optional` **icmpType?**: `string`

Defined in: [src/resources/firewall/types.ts:47](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L47)

Native named ICMP/ICMPv6 type; protocol must match.

***

### interface?

> `optional` **interface?**: `string`

Defined in: [src/resources/firewall/types.ts:43](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L43)

Guest config key (net0) or native host interface, where scope permits.

***

### log?

> `optional` **log?**: [`FirewallLogLevel`](../type-aliases/FirewallLogLevel.md)

Defined in: [src/resources/firewall/types.ts:41](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L41)

Native log severity.

***

### macro?

> `optional` **macro?**: `string`

Defined in: [src/resources/firewall/types.ts:45](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L45)

Native predefined macro name; compatibility is checked by Proxmox.

***

### protocol?

> `optional` **protocol?**: `string`

Defined in: [src/resources/firewall/types.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L27)

IP protocol name or decimal protocol ID, interpreted by Proxmox.

***

### source?

> `optional` **source?**: `string`

Defined in: [src/resources/firewall/types.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L29)

Native IP/CIDR/list/range, alias or +IP-set reference.

***

### sourcePort?

> `optional` **sourcePort?**: `string`

Defined in: [src/resources/firewall/types.ts:35](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/firewall/types.ts#L35)

Native source port/service/range list.
