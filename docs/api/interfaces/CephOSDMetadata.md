# Interface: CephOSDMetadata

Defined in: [src/resources/ceph/osd-types.ts:71](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L71)

Native metadata endpoint, distinct from cluster tree capacity.

## Properties

### devices

> **devices**: readonly [`CephOSDDevice`](CephOSDDevice.md)[]

Defined in: [src/resources/ceph/osd-types.ts:76](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L76)

Verified native backing devices.

---

### encrypted

> **encrypted**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:75](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L75)

Native daemon encryption evidence.

---

### host

> **host**: `string`

Defined in: [src/resources/ceph/osd-types.ts:73](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L73)

Native metadata host association.

---

### id

> **id**: `number`

Defined in: [src/resources/ceph/osd-types.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L72)

Native OSD identity.

---

### memoryBytes

> **memoryBytes**: `number`

Defined in: [src/resources/ceph/osd-types.ts:74](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L74)

Daemon proportional memory size, bytes; native zero can indicate stopped daemon.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:77](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L77)

Complete native osd/devices response, including addresses/version/data directory.
