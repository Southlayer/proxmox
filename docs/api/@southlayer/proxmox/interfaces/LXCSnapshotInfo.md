# Interface: LXCSnapshotInfo

Defined in: [src/resources/lxc/snapshots.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L15)

Native LXC snapshot tree entry, including read-only current pseudo-entry.

## Properties

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/lxc/snapshots.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L17)

Description.

***

### name

> **name**: `string`

Defined in: [src/resources/lxc/snapshots.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L16)

Native snapshot name.

***

### parent?

> `optional` **parent?**: `string`

Defined in: [src/resources/lxc/snapshots.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L19)

Native parent snapshot.

***

### timestamp?

> `optional` **timestamp?**: `number`

Defined in: [src/resources/lxc/snapshots.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/snapshots.ts#L18)

Creation Unix seconds.
