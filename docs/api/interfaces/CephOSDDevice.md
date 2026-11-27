# Interface: CephOSDDevice

Defined in: [src/resources/ceph/osd-types.ts:77](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L77)

One native OSD backing device. Paths always refer to the remote node.

## Properties

### path

> **path**: `string`

Defined in: [src/resources/ceph/osd-types.ts:79](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L79)

Remote device node.

***

### physicalDevices

> **physicalDevices**: `string`

Defined in: [src/resources/ceph/osd-types.ts:80](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L80)

Native underlying physical device list, retained as reported.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/osd-types.ts:84](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L84)

Complete device evidence.

***

### role

> **role**: `string`

Defined in: [src/resources/ceph/osd-types.ts:78](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L78)

Native block/db/wal role.

***

### sizeBytes

> **sizeBytes**: `number`

Defined in: [src/resources/ceph/osd-types.ts:81](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L81)

Source-reported bytes.

***

### supportsDiscard

> **supportsDiscard**: `boolean`

Defined in: [src/resources/ceph/osd-types.ts:82](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L82)

Native discard capability.

***

### type

> **type**: `string`

Defined in: [src/resources/ceph/osd-types.ts:83](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/ceph/osd-types.ts#L83)

Native device type such as hdd/ssd.
