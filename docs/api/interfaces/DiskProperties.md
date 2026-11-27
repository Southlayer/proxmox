# Interface: DiskProperties

Defined in: [src/resources/qemu/device-types.ts:26](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/device-types.ts#L26)

Deliberately narrow disk properties, serialized once for builders and resource operations.

## Properties

### backup?

> `optional` **backup?**: `boolean`

Defined in: [src/resources/qemu/device-types.ts:32](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/device-types.ts#L32)

Include in backups; explicit false is preserved.

***

### cache?

> `optional` **cache?**: `"none"` \| `"writethrough"` \| `"writeback"` \| `"unsafe"` \| `"directsync"`

Defined in: [src/resources/qemu/device-types.ts:34](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/device-types.ts#L34)

Cache mode; unsafe can lose data and is never chosen implicitly.

***

### discard?

> `optional` **discard?**: `boolean`

Defined in: [src/resources/qemu/device-types.ts:28](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/device-types.ts#L28)

Forward guest discard/TRIM; false serializes ignore.

***

### format?

> `optional` **format?**: `"raw"` \| `"qcow2"` \| `"vmdk"`

Defined in: [src/resources/qemu/device-types.ts:36](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/device-types.ts#L36)

Storage-dependent image format for allocation.

***

### iothread?

> `optional` **iothread?**: `boolean`

Defined in: [src/resources/qemu/device-types.ts:30](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/device-types.ts#L30)

Dedicated I/O thread; supported on VirtIO/SCSI buses only.

***

### media?

> `optional` **media?**: `"disk"` \| `"cdrom"`

Defined in: [src/resources/qemu/device-types.ts:38](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/device-types.ts#L38)

Optical or hard disk media.
