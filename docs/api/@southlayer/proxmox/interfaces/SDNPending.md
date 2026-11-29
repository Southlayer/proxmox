# Interface: SDNPending

Defined in: [src/resources/sdn/sdn.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L25)

Shared pending changes, not a transaction or atomic per-caller configuration snapshot.

## Properties

### controllers

> **controllers**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L31)

Native controller differences.

***

### vnets

> **vnets**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L29)

Native VNet differences.

***

### zones

> **zones**: readonly [`SDNRecord`](SDNRecord.md)[]

Defined in: [src/resources/sdn/sdn.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/sdn/sdn.ts#L27)

Native zone differences and lifecycle states.
