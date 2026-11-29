# Interface: CapacityEvidenceRequest

Defined in: [src/resources/placement/types.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L72)

Optional collection requirements, separate from planning/scoring callbacks.

## Properties

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L73)

Candidate storage ID restriction.

***

### template?

> `optional` **template?**: `string`

Defined in: [src/resources/placement/types.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L74)

Required local template volume or qemu:VMID/lxc:VMID.

***

### templates?

> `optional` **templates?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L75)

Batch collection evidence; inventories each relevant backend once.
