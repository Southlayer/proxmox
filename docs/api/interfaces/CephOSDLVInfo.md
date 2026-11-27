# Interface: CephOSDLVInfo

Defined in: [src/resources/ceph/osd-types.ts:83](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L83)

Verified native LVM backing-volume metadata; size is bytes, not a parsed shell value.

## Properties

### createdAt

> **createdAt**: `string`

Defined in: [src/resources/ceph/osd-types.ts:89](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L89)

Native creation timestamp text, not reinterpreted as local timezone.

---

### name

> **name**: `string`

Defined in: [src/resources/ceph/osd-types.ts:84](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L84)

Native LV name.

---

### path

> **path**: `string`

Defined in: [src/resources/ceph/osd-types.ts:85](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L85)

Remote LV path.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:90](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L90)

Complete native response.

---

### sizeBytes

> **sizeBytes**: `number`

Defined in: [src/resources/ceph/osd-types.ts:88](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L88)

Native exact LV size in bytes.

---

### uuid

> **uuid**: `string`

Defined in: [src/resources/ceph/osd-types.ts:86](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L86)

Native LV UUID.

---

### volumeGroup

> **volumeGroup**: `string`

Defined in: [src/resources/ceph/osd-types.ts:87](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L87)

Native volume-group name.
