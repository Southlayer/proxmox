# Interface: LXCCloneOptions

Defined in: [src/resources/lxc/container.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L26)

Clone placement; cloning never starts the target.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### bwlimit?

> `optional` **bwlimit?**: `number`

Defined in: [src/resources/lxc/container.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L34)

Bandwidth limit in KiB/s.

***

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/lxc/container.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L32)

Description for the clone.

***

### full?

> `optional` **full?**: `boolean`

Defined in: [src/resources/lxc/container.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L28)

Full copy rather than linked clone.

***

### hostname?

> `optional` **hostname?**: `string`

Defined in: [src/resources/lxc/container.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L27)

Destination hostname.

***

### pool?

> `optional` **pool?**: `string`

Defined in: [src/resources/lxc/container.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L31)

Destination resource pool.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### snapname?

> `optional` **snapname?**: `string`

Defined in: [src/resources/lxc/container.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L33)

Source snapshot.

***

### storage?

> `optional` **storage?**: `string`

Defined in: [src/resources/lxc/container.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L29)

Destination storage.

***

### target?

> `optional` **target?**: `string`

Defined in: [src/resources/lxc/container.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L30)

Destination node; subject to shared-storage constraints.
