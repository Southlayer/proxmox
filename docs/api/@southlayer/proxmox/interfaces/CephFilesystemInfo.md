# Interface: CephFilesystemInfo

Defined in: [src/resources/ceph/filesystems.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L16)

Native CephFS pool associations; no POSIX file API or mounting behavior is implied.

## Properties

### dataPool

> **dataPool**: `string`

Defined in: [src/resources/ceph/filesystems.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L21)

First native data pool name; dataPools is the complete set when available.

***

### dataPoolIds?

> `optional` **dataPoolIds?**: readonly `number`[]

Defined in: [src/resources/ceph/filesystems.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L24)

Complete native data pool IDs when reported.

***

### dataPools?

> `optional` **dataPools?**: readonly `string`[]

Defined in: [src/resources/ceph/filesystems.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L22)

Complete native data pool names when reported by this schema.

***

### metadataPool

> **metadataPool**: `string`

Defined in: [src/resources/ceph/filesystems.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L18)

Native metadata pool name.

***

### metadataPoolId?

> `optional` **metadataPoolId?**: `number`

Defined in: [src/resources/ceph/filesystems.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L19)

Native metadata pool ID, if reported.

***

### name

> **name**: `string`

Defined in: [src/resources/ceph/filesystems.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L17)

Filesystem name.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/ceph/filesystems.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L26)

Complete native mapping, including future fields.
