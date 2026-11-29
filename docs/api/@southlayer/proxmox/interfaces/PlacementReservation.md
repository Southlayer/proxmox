# Interface: PlacementReservation

Defined in: [src/resources/placement/types.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L73)

Application-owned outstanding allocation, never remotely reserved by this SDK.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/placement/types.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L74)

Qualified cluster identity.

***

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/placement/types.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L76)

Reserved vCPUs.

***

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/placement/types.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L77)

Reserved memory in MiB.

***

### node

> **node**: `string`

Defined in: [src/resources/placement/types.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L75)

Candidate node.

***

### storageBytes?

> `optional` **storageBytes?**: `number`

Defined in: [src/resources/placement/types.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L79)

Reserved disk bytes.

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L78)

Storage ID; shared reservations apply to every candidate seeing this shared backend.
