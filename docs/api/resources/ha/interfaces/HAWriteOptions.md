# Interface: HAWriteOptions

Defined in: [src/resources/ha/index.ts:29](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L29)

Native concurrency protection for updates.

## Extends

- [`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md)

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/ha/index.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L30)

Native config digest.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](../../../@southlayer/proxmox/interfaces/ReadOptions.md).[`signal`](../../../@southlayer/proxmox/interfaces/ReadOptions.md#signal)
