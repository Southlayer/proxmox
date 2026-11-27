# Interface: ZoneCommon

Defined in: [src/resources/sdn/zone-types.ts:2](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L2)

Common native zone settings; no DNS, DHCP or routing is enabled implicitly.

## Properties

### dns?

> `optional` **dns?**: `string`

Defined in: [src/resources/sdn/zone-types.ts:12](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L12)

Existing DNS backend ID.

***

### dnszone?

> `optional` **dnszone?**: `string`

Defined in: [src/resources/sdn/zone-types.ts:16](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L16)

DNS domain managed by the selected backend.

***

### id

> **id**: `string`

Defined in: [src/resources/sdn/zone-types.ts:4](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L4)

Native ID, 2–8 alphanumeric characters starting with a letter.

***

### ipam?

> `optional` **ipam?**: `string`

Defined in: [src/resources/sdn/zone-types.ts:10](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L10)

Existing IPAM backend ID.

***

### mtu?

> `optional` **mtu?**: `number`

Defined in: [src/resources/sdn/zone-types.ts:8](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L8)

Maximum transmission unit in bytes.

***

### nodes?

> `optional` **nodes?**: readonly `string`[]

Defined in: [src/resources/sdn/zone-types.ts:6](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L6)

Deployment node restrictions; omitted means native cluster policy.

***

### reversedns?

> `optional` **reversedns?**: `string`

Defined in: [src/resources/sdn/zone-types.ts:14](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/zone-types.ts#L14)

Existing reverse DNS backend ID.
