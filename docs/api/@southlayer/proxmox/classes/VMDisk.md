# Class: VMDisk

Defined in: [src/resources/qemu/disks.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L63)

One VM disk slot. Operations reuse native config/task endpoints and never poll implicitly.

## Properties

### id

> `readonly` **id**: [`ManagedDiskId`](../type-aliases/ManagedDiskId.md)

Defined in: [src/resources/qemu/disks.ts:69](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L69)

Native disk slot name.

## Methods

### attach()

> **attach**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/disks.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L83)

Attaches/allocates only in a vacant slot, using a read digest to prevent races.

#### Parameters

##### config

[`DiskDefinition`](../type-aliases/DiskDefinition.md)

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

null or a native config task; no automatic reboot or destructive replacement.

***

### detach()

> **detach**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/disks.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L93)

Detaches an attached disk without force; upstream retains its volume as unused.

#### Parameters

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### import()

> **import**(`source`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/disks.ts:173](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L173)

Imports from a remote PVE volume/path into a vacant slot via import-from.
Absolute paths are trusted deployment inputs; do not accept tenant-supplied paths.
No SDK-host file I/O/upload occurs. The source must not be modified during import.

#### Parameters

##### source

[`ImportDiskOptions`](../interfaces/ImportDiskOptions.md)

Remote source volume/path and target storage/format.

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

Digest guard and local cancellation.

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

null on synchronous completion, otherwise a native configuration task.

#### Throws

For occupied slots, missing digest, import rejection or unknown submission outcome.

***

### move()

> **move**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/disks.ts:139](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L139)

Moves to explicit storage; delete=true alone authorizes deleting the source copy.

#### Parameters

##### options

[`MoveDiskOptions`](../interfaces/MoveDiskOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### remove()

> **remove**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/disks.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L97)

Explicitly destroys the disk volume using force-delete; never used by detach().

#### Parameters

##### options

[`RemoveDiskOptions`](../interfaces/RemoveDiskOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### resize()

> **resize**(`resize`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/disks.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/disks.ts#L116)

Extends volume size using native PUT /resize and returns its real UPID.
Upstream rejects shrinking. No partition or filesystem resizing is performed.

#### Parameters

##### resize

[`ResizeDiskOptions`](../interfaces/ResizeDiskOptions.md)

Explicit additive or absolute capacity, with positive size units.

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

Digest guard and local request cancellation.

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native resize task; local timeout/cancellation does not stop the remote resize.

#### Throws

For invalid input, permission/storage errors or unknown write outcome.
