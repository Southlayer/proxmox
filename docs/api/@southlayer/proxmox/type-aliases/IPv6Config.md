# Type Alias: IPv6Config

> **IPv6Config** = \{ `address`: `string`; `gateway?`: `string`; `mode?`: `never`; \} \| \{ `address?`: `never`; `gateway?`: `never`; `mode`: `"auto"` \| `"dhcp"`; \}

Defined in: [src/resources/cloud-init/types.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/cloud-init/types.ts#L16)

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
