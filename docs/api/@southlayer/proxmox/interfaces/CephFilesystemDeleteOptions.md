# Interface: CephFilesystemDeleteOptions

Defined in: [src/resources/ceph/filesystems.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L36)

Explicit filesystem destruction; pool and storage deletion remain separate opt-ins.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### destroy

> **destroy**: `true`

Defined in: [src/resources/ceph/filesystems.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L37)

Required acknowledgement of irreversible filesystem removal.

***

### removePools?

> `optional` **removePools?**: `boolean`

Defined in: [src/resources/ceph/filesystems.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L38)

Explicitly remove underlying metadata/data pools as part of the native operation; default false.

***

### removeStorageDefinitions?

> `optional` **removeStorageDefinitions?**: `boolean`

Defined in: [src/resources/ceph/filesystems.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/ceph/filesystems.ts#L39)

Explicitly remove native managed storage entries, subject to native disabled/reference checks; default false.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
