# Interface: CephOSDConfiguration

Defined in: [src/resources/ceph/osd-types.ts:60](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L60)

Explicit BlueStore creation; native ceph-volume may erase/initialize devices.

## Properties

### dbDevice?

> `optional` **dbDevice?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:63](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L63)

Optional separate remote DB device.

***

### dbSizeGiB?

> `optional` **dbSizeGiB?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:64](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L64)

Explicit DB allocation in binary GiB, at least 1; requires dbDevice.

***

### destroy

> **destroy**: `true`

Defined in: [src/resources/ceph/osd-types.ts:61](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L61)

Required acknowledgement of destructive physical-device initialization.

***

### device

> **device**: `string`

Defined in: [src/resources/ceph/osd-types.ts:62](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L62)

Trusted remote /dev path for the data device.

***

### deviceClass?

> `optional` **deviceClass?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:68](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L68)

Optional CRUSH device class for creation.

***

### encrypted?

> `optional` **encrypted?**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:67](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L67)

Native dm-crypt encryption selection.

***

### osdsPerDevice?

> `optional` **osdsPerDevice?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:69](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L69)

Native OSD count per device; mutually exclusive with DB/WAL devices.

***

### walDevice?

> `optional` **walDevice?**: `string`

Defined in: [src/resources/ceph/osd-types.ts:65](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L65)

Optional separate remote WAL device.

***

### walSizeGiB?

> `optional` **walSizeGiB?**: `number`

Defined in: [src/resources/ceph/osd-types.ts:66](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L66)

Explicit WAL allocation in binary GiB, at least 0.5; requires walDevice.
