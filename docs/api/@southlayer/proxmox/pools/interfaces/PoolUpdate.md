# Interface: PoolUpdate

Defined in: [src/resources/pools/index.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L14)

Native membership update; guest IDs include QEMU and LXC.

## Properties

### allowMove?

> `optional` **allowMove?**: `boolean`

Defined in: [src/resources/pools/index.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L20)

Explicitly move guests from another pool; default false.

***

### comment?

> `optional` **comment?**: `string`

Defined in: [src/resources/pools/index.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L15)

Pool description.

***

### delete?

> `optional` **delete?**: `boolean`

Defined in: [src/resources/pools/index.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L19)

Remove supplied members instead of adding them.

***

### network?

> `optional` **network?**: readonly `string`[]

Defined in: [src/resources/pools/index.ts:18](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L18)

Explicit native VNet resource permissions.

***

### storage?

> `optional` **storage?**: readonly `string`[]

Defined in: [src/resources/pools/index.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L17)

Explicit storage IDs to add/remove.

***

### vms?

> `optional` **vms?**: readonly `number`[]

Defined in: [src/resources/pools/index.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/pools/index.ts#L16)

Explicit guest IDs to add/remove.
