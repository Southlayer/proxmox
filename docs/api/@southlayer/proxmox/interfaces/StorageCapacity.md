# Interface: StorageCapacity

Defined in: [src/resources/placement/types.ts:4](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L4)

One node-visible storage observation; shared capacity must never be summed across nodes.

## Properties

### allocatedBytes?

> `optional` **allocatedBytes?**: `number`

Defined in: [src/resources/placement/types.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L14)

Configured virtual disk bytes, when separately inventoried.

***

### available?

> `optional` **available?**: `boolean`

Defined in: [src/resources/placement/types.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L10)

Enabled and active evidence.

***

### availableBytes?

> `optional` **availableBytes?**: `number`

Defined in: [src/resources/placement/types.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L12)

Native physical/backend available bytes.

***

### backend

> **backend**: `string`

Defined in: [src/resources/placement/types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L6)

Native backend type.

***

### id

> **id**: `string`

Defined in: [src/resources/placement/types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L5)

Cluster storage ID.

***

### shared?

> `optional` **shared?**: `boolean`

Defined in: [src/resources/placement/types.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L7)

Native shared-storage flag.

***

### thin?

> `optional` **thin?**: `boolean`

Defined in: [src/resources/placement/types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L8)

Explicit thin-provisioning evidence; unknown is not evidence of thick storage.

***

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/resources/placement/types.ts:11](https://github.com/Southlayer/proxmox/blob/main/src/resources/placement/types.ts#L11)

Native total bytes.
