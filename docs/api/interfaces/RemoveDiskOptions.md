# Interface: RemoveDiskOptions

Defined in: [src/resources/qemu/disks.ts:47](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/disks.ts#L47)

Explicit consent to volume destruction; detaching is a separate method.

## Extends

- [`ConfigUpdateOptions`](ConfigUpdateOptions.md)

## Properties

### destroy

> **destroy**: `true`

Defined in: [src/resources/qemu/disks.ts:49](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/disks.ts#L49)

Must be true; volume deletion is irreversible and never inferred.

***

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/qemu/types.ts:138](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L138)

Expected SHA1 config digest; rejects concurrent changes remotely.

#### Inherited from

[`ConfigUpdateOptions`](ConfigUpdateOptions.md).[`digest`](ConfigUpdateOptions.md#digest)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

[`ConfigUpdateOptions`](ConfigUpdateOptions.md).[`signal`](ConfigUpdateOptions.md#signal)
