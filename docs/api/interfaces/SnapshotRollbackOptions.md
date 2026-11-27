# Interface: SnapshotRollbackOptions

Defined in: [src/resources/qemu/snapshots.ts:38](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L38)

Explicit rollback behavior; upstream always starts snapshots that include RAM.

## Extends

- `NativeOptions`

## Properties

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

`NativeOptions.signal`

---

### start?

> `optional` **start?**: `boolean`

Defined in: [src/resources/qemu/snapshots.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/snapshots.ts#L40)

Start after rollback even without RAM state; default false.
