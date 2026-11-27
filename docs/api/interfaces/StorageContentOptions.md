# Interface: StorageContentOptions

Defined in: [src/resources/storage/node-types.ts:51](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L51)

Verified content filters; the endpoint returns a whole bounded HTTP response.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### content?

> `optional` **content?**: [`StorageContentType`](../type-aliases/StorageContentType.md)

Defined in: [src/resources/storage/node-types.ts:52](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L52)

One native content category.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)

***

### vmid?

> `optional` **vmid?**: `number`

Defined in: [src/resources/storage/node-types.ts:53](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/node-types.ts#L53)

Optional owner VMID.
