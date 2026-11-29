# Interface: FabricConfig

Defined in: [src/resources/sdn/fabric-types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L5)

Native Fabric definition; protocol-specific validity remains authoritative upstream.

## Properties

### area?

> `optional` **area?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L12)

OSPF area, parsed by the native Rust implementation.

***

### csnp\_interval?

> `optional` **csnp\_interval?**: `number`

Defined in: [src/resources/sdn/fabric-types.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L11)

OpenFabric CSNP interval seconds, 1–600.

***

### hello\_interval?

> `optional` **hello\_interval?**: `number`

Defined in: [src/resources/sdn/fabric-types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L10)

OpenFabric hello interval seconds, 1–600.

***

### ip\_prefix?

> `optional` **ip\_prefix?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L8)

Native IPv4 node-prefix CIDR.

***

### ip6\_prefix?

> `optional` **ip6\_prefix?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L9)

Native IPv6 node-prefix CIDR.

***

### persistent\_keepalive?

> `optional` **persistent\_keepalive?**: `number`

Defined in: [src/resources/sdn/fabric-types.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L14)

WireGuard keepalive seconds, 0–65535; zero disables.

***

### protocol

> **protocol**: [`FabricProtocol`](../type-aliases/FabricProtocol.md)

Defined in: [src/resources/sdn/fabric-types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L6)

Explicit native protocol; changing an existing protocol is not implied.

***

### redistribute?

> `optional` **redistribute?**: readonly `string`[]

Defined in: [src/resources/sdn/fabric-types.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L15)

Native protocol/route-map redistribution compounds, repeated array entries.

***

### route\_filter?

> `optional` **route\_filter?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L13)

Verified native prefix-list reference.

***

### zone?

> `optional` **zone?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L7)

Dedicated-VRF simple zone; BGP/OSPF only.
