# Interface: SnapshotCreateOptions

Defined in: [src/resources/qemu/snapshots.ts:31](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L31)

Explicit snapshot creation options; RAM inclusion consumes additional storage.

## Extends

- [`NativeOptions`](NativeOptions.md)

## Properties

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/qemu/snapshots.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L35)

Snapshot description.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

[`NativeOptions`](NativeOptions.md).[`signal`](NativeOptions.md#signal)

***

### vmstate?

> `optional` **vmstate?**: `boolean`

Defined in: [src/resources/qemu/snapshots.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/snapshots.ts#L33)

Save guest RAM as well as disk state.
