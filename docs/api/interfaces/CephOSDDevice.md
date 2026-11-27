# Interface: CephOSDDevice

Defined in: [src/resources/ceph/osd-types.ts:61](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L61)

One native OSD backing device. Paths always refer to the remote node.

## Properties

### path

> **path**: `string`

Defined in: [src/resources/ceph/osd-types.ts:63](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L63)

Remote device node.

---

### physicalDevices

> **physicalDevices**: `string`

Defined in: [src/resources/ceph/osd-types.ts:64](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L64)

Native underlying physical device list, retained as reported.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:68](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L68)

Complete device evidence.

---

### role

> **role**: `string`

Defined in: [src/resources/ceph/osd-types.ts:62](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L62)

Native block/db/wal role.

---

### sizeBytes

> **sizeBytes**: `number`

Defined in: [src/resources/ceph/osd-types.ts:65](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L65)

Source-reported bytes.

---

### supportsDiscard

> **supportsDiscard**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:66](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L66)

Native discard capability.

---

### type

> **type**: `string`

Defined in: [src/resources/ceph/osd-types.ts:67](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L67)

Native device type such as hdd/ssd.
