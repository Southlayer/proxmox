# Interface: NativeOptions

Defined in: [src/resources/qemu/requests.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/requests.ts#L23)

Native scalar options and optional local cancellation.

## Extended by

- [`SnapshotCreateOptions`](SnapshotCreateOptions.md)
- [`SnapshotRollbackOptions`](SnapshotRollbackOptions.md)
- [`SnapshotDeleteOptions`](SnapshotDeleteOptions.md)
- [`ConfigUpdateOptions`](ConfigUpdateOptions.md)
- [`CloneOptions`](CloneOptions.md)
- [`MigrationOptions`](MigrationOptions.md)
- [`DeleteVMOptions`](DeleteVMOptions.md)
- [`CreateVMOptions`](CreateVMOptions.md)
- [`PowerOptions`](PowerOptions.md)
- [`ShutdownOptions`](ShutdownOptions.md)
- [`SuspendOptions`](SuspendOptions.md)

## Properties

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.
