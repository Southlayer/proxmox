# Interface: NodeStorageListOptions

Defined in: [src/resources/storage/node-types.ts:21](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L21)

Native storage discovery filters; no synthetic pagination or background discovery.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### content?

> `optional` **content?**: readonly [`StorageContentType`](../type-aliases/StorageContentType.md)[]

Defined in: [src/resources/storage/node-types.ts:23](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L23)

Required content categories.

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/resources/storage/node-types.ts:24](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L24)

Include only enabled definitions.

***

### format?

> `optional` **format?**: `boolean`

Defined in: [src/resources/storage/node-types.ts:26](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L26)

Include native format metadata.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### storage?

> `optional` **storage?**: `string`

Defined in: [src/resources/storage/node-types.ts:22](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L22)

Restrict to one storage ID.

***

### target?

> `optional` **target?**: `string`

Defined in: [src/resources/storage/node-types.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L25)

Restrict to content shared with this other node.
