# Interface: StorageCapacity

Defined in: [src/resources/placement/types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L4)

One node-visible storage observation; shared capacity must never be summed across nodes.

## Properties

### allocatedBytes?

> `optional` **allocatedBytes?**: `number`

Defined in: [src/resources/placement/types.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L16)

Configured virtual disk bytes, when separately inventoried.

***

### available?

> `optional` **available?**: `boolean`

Defined in: [src/resources/placement/types.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L12)

Enabled and active evidence.

***

### availableBytes?

> `optional` **availableBytes?**: `number`

Defined in: [src/resources/placement/types.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L14)

Native physical/backend available bytes.

***

### backend

> **backend**: `string`

Defined in: [src/resources/placement/types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L6)

Native backend type.

***

### contents?

> `optional` **contents?**: readonly `string`[]

Defined in: [src/resources/placement/types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L7)

Native supported content categories; images for QEMU, rootdir for LXC.

***

### id

> **id**: `string`

Defined in: [src/resources/placement/types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L5)

Cluster storage ID.

***

### shared?

> `optional` **shared?**: `boolean`

Defined in: [src/resources/placement/types.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L9)

Native shared-storage flag.

***

### thin?

> `optional` **thin?**: `boolean`

Defined in: [src/resources/placement/types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L10)

Explicit thin-provisioning evidence; unknown is not evidence of thick storage.

***

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/resources/placement/types.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L13)

Native total bytes.
