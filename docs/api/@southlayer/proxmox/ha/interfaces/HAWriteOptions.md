# Interface: HAWriteOptions

Defined in: [src/resources/ha/index.ts:27](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L27)

Native concurrency protection for updates.

## Extends

- [`ReadOptions`](../../interfaces/ReadOptions.md)

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/ha/index.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/ha/index.ts#L28)

Native config digest.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](../../interfaces/ReadOptions.md).[`signal`](../../interfaces/ReadOptions.md#signal)
