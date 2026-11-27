# Interface: SubnetConfiguration

Defined in: [src/resources/sdn/subnets.ts:36](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L36)

Native IPv4/IPv6 subnet definition; no global uniqueness or private-only policy.

## Properties

### cidr

> **cidr**: `string`

Defined in: [src/resources/sdn/subnets.ts:38](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L38)

Canonical CIDR, including public IPv4/IPv6 networks.

***

### dhcp-dns-server?

> `optional` **dhcp-dns-server?**: `string`

Defined in: [src/resources/sdn/subnets.ts:46](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L46)

DHCP DNS server, matching subnet family.

***

### dhcpRanges?

> `optional` **dhcpRanges?**: readonly [`DHCPRange`](DHCPRange.md)[]

Defined in: [src/resources/sdn/subnets.ts:48](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L48)

Ordered, non-overlapping native DHCP ranges.

***

### dnszoneprefix?

> `optional` **dnszoneprefix?**: `string`

Defined in: [src/resources/sdn/subnets.ts:44](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L44)

DNS zone prefix under the zone's configured DNS domain.

***

### gateway?

> `optional` **gateway?**: `string`

Defined in: [src/resources/sdn/subnets.ts:40](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L40)

Gateway of matching family, normally inside the subnet; IPv4 /32 permits point-to-point outside gateway.

***

### snat?

> `optional` **snat?**: `boolean`

Defined in: [src/resources/sdn/subnets.ts:42](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/subnets.ts#L42)

Explicit masquerading; never enabled automatically.
