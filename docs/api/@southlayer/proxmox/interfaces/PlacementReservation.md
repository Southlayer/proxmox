# Interface: PlacementReservation

Defined in: [src/resources/placement/types.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L65)

Application-owned outstanding allocation, never remotely reserved by this SDK.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/placement/types.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L66)

Qualified cluster identity.

***

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/placement/types.ts:68](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L68)

Reserved vCPUs.

***

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/placement/types.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L69)

Reserved memory in MiB.

***

### node

> **node**: `string`

Defined in: [src/resources/placement/types.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L67)

Candidate node.

***

### storageBytes?

> `optional` **storageBytes?**: `number`

Defined in: [src/resources/placement/types.ts:71](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L71)

Reserved disk bytes.

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L70)

Storage ID; shared reservations apply to every candidate seeing this shared backend.
