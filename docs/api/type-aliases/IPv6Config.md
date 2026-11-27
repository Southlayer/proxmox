# Type Alias: IPv6Config

> **IPv6Config** = \{ `address`: `string`; `gateway?`: `string`; `mode?`: `never`; \} \| \{ `address?`: `never`; `gateway?`: `never`; `mode`: `"auto"` \| `"dhcp"`; \}

Defined in: [src/resources/cloud-init/types.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L16)

Native IPv6 addressing; auto is SLAAC, dhcp uses DHCPv6.

## Union Members

### Type Literal

\{ `address`: `string`; `gateway?`: `string`; `mode?`: `never`; \}

#### address

> **address**: `string`

Static IPv6 CIDR.

#### gateway?

> `optional` **gateway?**: `string`

Optional IPv6 gateway.

#### mode?

> `optional` **mode?**: `never`

Static shape excludes automatic mode.

***

### Type Literal

\{ `address?`: `never`; `gateway?`: `never`; `mode`: `"auto"` \| `"dhcp"`; \}

#### address?

> `optional` **address?**: `never`

No static CIDR in automatic mode.

#### gateway?

> `optional` **gateway?**: `never`

No static gateway in automatic mode.

#### mode

> **mode**: `"auto"` \| `"dhcp"`

Documented automatic addressing.
