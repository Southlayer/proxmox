# Interface: BackupJobWriteOptions

Defined in: [src/resources/backups/types.ts:86](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L86)

Explicit removal of native scheduled-job properties, without inventing digest support.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### delete?

> `optional` **delete?**: readonly `string`[]

Defined in: [src/resources/backups/types.ts:87](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L87)

Native property names, e.g. all or pool when changing selection; id cannot be removed.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
