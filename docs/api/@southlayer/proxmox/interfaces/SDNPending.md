# Interface: SDNPending

Defined in: [src/resources/sdn/sdn.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L26)

Shared pending changes, not a transaction or atomic per-caller configuration snapshot.

## Properties

### controllers

> **controllers**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L32)

Native controller differences.

***

### vnets

> **vnets**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L30)

Native VNet differences.

***

### zones

> **zones**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L28)

Native zone differences and lifecycle states.
