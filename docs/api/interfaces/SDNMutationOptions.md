# Interface: SDNMutationOptions

Defined in: [src/resources/sdn/locking.ts:8](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/locking.ts#L8)

Explicit native lock-aware mutation settings; this token is not an API authentication credential.

## Extends

- [`ReadOptions`](ReadOptions.md)

## Extended by

- [`SDNApplyOptions`](SDNApplyOptions.md)
- [`SDNWriteOptions`](SDNWriteOptions.md)

## Properties

### lockToken?

> `optional` **lockToken?**: `string`

Defined in: [src/resources/sdn/locking.ts:10](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/sdn/locking.ts#L10)

Opaque native SDN concurrency token. Keep it out of application logs.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/shared/data.ts:7](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/shared/data.ts#L7)

Cancels local I/O without cancelling remote operations.

#### Inherited from

[`ReadOptions`](ReadOptions.md).[`signal`](ReadOptions.md#signal)
