# Interface: LXCWriteOptions

Defined in: [src/resources/lxc/container.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L19)

Digest-protected synchronous native config update settings.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Properties

### delete?

> `optional` **delete?**: `string`

Defined in: [src/resources/lxc/container.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L21)

Explicit native keys to delete; volume deletion may leave unused storage.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/lxc/container.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L20)

SHA-1 native config digest for optimistic concurrency.

***

### revert?

> `optional` **revert?**: `string`

Defined in: [src/resources/lxc/container.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L22)

Explicit pending keys to revert.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/main/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
