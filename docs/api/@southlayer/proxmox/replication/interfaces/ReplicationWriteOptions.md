# Interface: ReplicationWriteOptions

Defined in: [src/resources/replication/index.ts:46](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L46)

Digest-protected configuration settings.

## Extends

- [`ReadOptions`](../../interfaces/ReadOptions.md)

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/replication/index.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/replication/index.ts#L47)

Native configuration digest.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](../../interfaces/ReadOptions.md).[`signal`](../../interfaces/ReadOptions.md#signal)
