# Interface: FabricNodeConfig

Defined in: [src/resources/sdn/fabric-types.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L18)

Native Fabric node definition; internal WireGuard keys are generated/managed by Proxmox.

## Properties

### allowed\_ips?

> `optional` **allowed\_ips?**: readonly `string`[]

Defined in: [src/resources/sdn/fabric-types.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L26)

Native WireGuard routed CIDRs.

***

### endpoint?

> `optional` **endpoint?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L25)

Native peer endpoint address.

***

### interfaces?

> `optional` **interfaces?**: readonly `string`[]

Defined in: [src/resources/sdn/fabric-types.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L22)

Native protocol-specific interface compounds.

***

### ip?

> `optional` **ip?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L20)

Native IPv4 node address.

***

### ip6?

> `optional` **ip6?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L21)

Native IPv6 node address.

***

### peers?

> `optional` **peers?**: readonly `string`[]

Defined in: [src/resources/sdn/fabric-types.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L27)

Native WireGuard peer compounds.

***

### protocol

> **protocol**: [`FabricProtocol`](../type-aliases/FabricProtocol.md)

Defined in: [src/resources/sdn/fabric-types.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L19)

Must match the Fabric protocol.

***

### public\_key?

> `optional` **public\_key?**: `string`

Defined in: [src/resources/sdn/fabric-types.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L23)

WireGuard external node public key; never a private key.

***

### role?

> `optional` **role?**: `"internal"` \| `"external"`

Defined in: [src/resources/sdn/fabric-types.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/fabric-types.ts#L24)

Native WireGuard node role.
