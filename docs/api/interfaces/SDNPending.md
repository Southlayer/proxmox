# Interface: SDNPending

Defined in: [src/resources/sdn/sdn.ts:24](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L24)

Shared pending changes, not a transaction or atomic per-caller configuration snapshot.

## Properties

### controllers

> **controllers**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:30](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L30)

Native controller differences.

***

### vnets

> **vnets**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:28](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L28)

Native VNet differences.

***

### zones

> **zones**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:26](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/sdn.ts#L26)

Native zone differences and lifecycle states.
