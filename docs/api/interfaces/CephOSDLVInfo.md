# Interface: CephOSDLVInfo

Defined in: [src/resources/ceph/osd-types.ts:99](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L99)

Verified native LVM backing-volume metadata; size is bytes, not a parsed shell value.

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [src/resources/ceph/osd-types.ts:105](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L105)

Native creation timestamp text, not reinterpreted as local timezone.

***

### name

> **name**: `string`

Defined in: [src/resources/ceph/osd-types.ts:100](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L100)

Native LV name.

***

### path

> **path**: `string`

Defined in: [src/resources/ceph/osd-types.ts:101](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L101)

Remote LV path.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:106](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L106)

Complete native response.

***

### sizeBytes

> **sizeBytes**: `number`

Defined in: [src/resources/ceph/osd-types.ts:104](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L104)

Native exact LV size in bytes.

***

### uuid

> **uuid**: `string`

Defined in: [src/resources/ceph/osd-types.ts:102](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L102)

Native LV UUID.

***

### volumeGroup

> **volumeGroup**: `string`

Defined in: [src/resources/ceph/osd-types.ts:103](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L103)

Native volume-group name.
