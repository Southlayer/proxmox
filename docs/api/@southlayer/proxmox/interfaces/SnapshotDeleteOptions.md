# Interface: SnapshotDeleteOptions

Defined in: [src/resources/qemu/snapshots.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L43)

Explicit deletion policy; force may discard config even when storage cleanup fails.

## Extends

- [`NativeOptions`](NativeOptions.md)

## Properties

### force?

> `optional` **force?**: `boolean`

Defined in: [src/resources/qemu/snapshots.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L45)

Force config removal on storage snapshot failure; never enabled implicitly.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

[`NativeOptions`](NativeOptions.md).[`signal`](NativeOptions.md#signal)
