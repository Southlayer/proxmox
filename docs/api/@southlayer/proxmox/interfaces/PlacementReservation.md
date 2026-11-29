# Interface: PlacementReservation

Defined in: [src/resources/placement/types.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L79)

Application-owned outstanding allocation, never remotely reserved by this SDK.

## Properties

### cluster

> **cluster**: `string`

Defined in: [src/resources/placement/types.ts:80](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L80)

Qualified cluster identity.

***

### cores?

> `optional` **cores?**: `number`

Defined in: [src/resources/placement/types.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L83)

Reserved vCPUs.

***

### guestId?

> `optional` **guestId?**: `number`

Defined in: [src/resources/placement/types.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L82)

Existing provisioned guest identity: skip reservation once observed in this cluster.

***

### memory?

> `optional` **memory?**: `number`

Defined in: [src/resources/placement/types.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L84)

Reserved memory in MiB.

***

### node

> **node**: `string`

Defined in: [src/resources/placement/types.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L81)

Candidate node.

***

### sharedStorageIdentity?

> `optional` **sharedStorageIdentity?**: `string`

Defined in: [src/resources/placement/types.ts:86](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L86)

Caller-verified shared allocation namespace; applies storage bytes across clusters, never CPU/RAM.

***

### storageBytes?

> `optional` **storageBytes?**: `number`

Defined in: [src/resources/placement/types.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L87)

Reserved disk bytes.

***

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:85](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L85)

Storage ID; shared reservations apply to every candidate seeing this shared backend.
