# Interface: CapacityEvidenceRequest

Defined in: [src/resources/placement/types.ts:68](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L68)

Optional collection requirements, separate from planning/scoring callbacks.

## Properties

### storageId?

> `optional` **storageId?**: `string`

Defined in: [src/resources/placement/types.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L69)

Candidate storage ID restriction.

***

### template?

> `optional` **template?**: `string`

Defined in: [src/resources/placement/types.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L70)

Required local template volume or qemu:VMID/lxc:VMID.
