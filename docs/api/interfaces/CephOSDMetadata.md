# Interface: CephOSDMetadata

Defined in: [src/resources/ceph/osd-types.ts:87](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L87)

Native metadata endpoint, distinct from cluster tree capacity.

## Properties

### devices

> **devices**: readonly [`CephOSDDevice`](CephOSDDevice.md)[]

Defined in: [src/resources/ceph/osd-types.ts:92](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L92)

Verified native backing devices.

***

### encrypted

> **encrypted**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:91](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L91)

Native daemon encryption evidence.

***

### host

> **host**: `string`

Defined in: [src/resources/ceph/osd-types.ts:89](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L89)

Native metadata host association.

***

### id

> **id**: `number`

Defined in: [src/resources/ceph/osd-types.ts:88](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L88)

Native OSD identity.

***

### memoryBytes

> **memoryBytes**: `number`

Defined in: [src/resources/ceph/osd-types.ts:90](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L90)

Daemon proportional memory size, bytes; native zero can indicate stopped daemon.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:93](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L93)

Complete native osd/devices response, including addresses/version/data directory.
