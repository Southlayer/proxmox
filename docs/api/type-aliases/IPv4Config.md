# Type Alias: IPv4Config

> **IPv4Config** = \{ `address`: `string`; `gateway?`: `string`; `mode?`: `never`; \} \| \{ `address?`: `never`; `gateway?`: `never`; `mode`: `"dhcp"`; \}

Defined in: [src/resources/cloud-init/types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/types.ts#L4)

Static CIDR addressing or an explicit native automatic mode; gateways require static addresses.

## Union Members

### Type Literal

\{ `address`: `string`; `gateway?`: `string`; `mode?`: `never`; \}

#### address

> **address**: `string`

Static IPv4 CIDR.

#### gateway?

> `optional` **gateway?**: `string`

Optional IPv4 gateway.

#### mode?

> `optional` **mode?**: `never`

Static shape excludes automatic mode.

***

### Type Literal

\{ `address?`: `never`; `gateway?`: `never`; `mode`: `"dhcp"`; \}

#### address?

> `optional` **address?**: `never`

No static CIDR in DHCP mode.

#### gateway?

> `optional` **gateway?**: `never`

No static gateway in DHCP mode.

#### mode

> **mode**: `"dhcp"`

Native DHCP.
