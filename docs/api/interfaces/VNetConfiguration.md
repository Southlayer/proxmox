# Interface: VNetConfiguration

Defined in: [src/resources/sdn/vnets.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/vnets.ts#L27)

Native VNet configuration, cluster-scoped rather than node-owned.

## Properties

### alias?

> `optional` **alias?**: `string`

Defined in: [src/resources/sdn/vnets.ts:33](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/vnets.ts#L33)

Display alias; not an interface identifier.

***

### id

> **id**: `string`

Defined in: [src/resources/sdn/vnets.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/vnets.ts#L29)

Native 2–8 character VNet ID.

***

### isolate-ports?

> `optional` **isolate-ports?**: `boolean`

Defined in: [src/resources/sdn/vnets.ts:39](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/vnets.ts#L39)

Explicit native bridge port isolation.

***

### tag?

> `optional` **tag?**: `number`

Defined in: [src/resources/sdn/vnets.ts:35](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/vnets.ts#L35)

VLAN tag or VXLAN VNI; native zone type determines bounds.

***

### vlanaware?

> `optional` **vlanaware?**: `boolean`

Defined in: [src/resources/sdn/vnets.ts:37](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/vnets.ts#L37)

Explicit VLAN-aware bridge configuration.

***

### zone

> **zone**: `string`

Defined in: [src/resources/sdn/vnets.ts:31](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/vnets.ts#L31)

Existing zone; its type determines tag semantics.
