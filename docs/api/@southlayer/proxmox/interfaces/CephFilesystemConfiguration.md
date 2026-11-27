# Interface: CephFilesystemConfiguration

Defined in: [src/resources/ceph/filesystems.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L31)

Explicit filesystem creation; native code also creates named data/metadata pools and requires standby MDS.

## Properties

### name

> **name**: `string`

Defined in: [src/resources/ceph/filesystems.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L32)

Explicit new filesystem identity. Native pools are name_data/name_metadata.

***

### pgNum?

> `optional` **pgNum?**: `number`

Defined in: [src/resources/ceph/filesystems.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L33)

Native data-pool PG count, 8–32768; native metadata count is one quarter.
