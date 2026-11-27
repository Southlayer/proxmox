# Interface: CephOSDConfiguration

Defined in: [src/resources/ceph/osd-types.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L44)

Explicit BlueStore creation; native ceph-volume may erase/initialize devices.

## Properties

### dbDevice?

> `optional` **dbDevice?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:47](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L47)

Optional separate remote DB device.

---

### dbSizeGiB?

> `optional` **dbSizeGiB?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L48)

Explicit DB allocation in binary GiB, at least 1; requires dbDevice.

---

### destroy

> **destroy**: `true`

Defined in: [src/resources/ceph/osd-types.ts:45](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L45)

Required acknowledgement of destructive physical-device initialization.

---

### device

> **device**: `string`

Defined in: [src/resources/ceph/osd-types.ts:46](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L46)

Trusted remote /dev path for the data device.

---

### deviceClass?

> `optional` **deviceClass?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:52](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L52)

Optional CRUSH device class for creation.

---

### encrypted?

> `optional` **encrypted?**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:51](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L51)

Native dm-crypt encryption selection.

---

### osdsPerDevice?

> `optional` **osdsPerDevice?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:53](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L53)

Native OSD count per device; mutually exclusive with DB/WAL devices.

---

### walDevice?

> `optional` **walDevice?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:49](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L49)

Optional separate remote WAL device.

---

### walSizeGiB?

> `optional` **walSizeGiB?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:50](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/ceph/osd-types.ts#L50)

Explicit WAL allocation in binary GiB, at least 0.5; requires walDevice.
