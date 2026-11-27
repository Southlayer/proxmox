# Interface: SnapshotCreateOptions

Defined in: [src/resources/qemu/snapshots.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L31)

Explicit snapshot creation options; RAM inclusion consumes additional storage.

## Extends

- `NativeOptions`

## Properties

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/qemu/snapshots.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L35)

Snapshot description.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

`NativeOptions.signal`

---

### vmstate?

> `optional` **vmstate?**: `boolean`

Defined in: [src/resources/qemu/snapshots.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L33)

Save guest RAM as well as disk state.
