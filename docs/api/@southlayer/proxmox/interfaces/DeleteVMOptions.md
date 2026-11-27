# Interface: DeleteVMOptions

Defined in: [src/resources/qemu/types.ts:196](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L196)

Explicit destructive VM deletion settings.

## Extends

- [`NativeOptions`](NativeOptions.md)

## Properties

### destroy-unreferenced-disks?

> `optional` **destroy-unreferenced-disks?**: `boolean`

Defined in: [src/resources/qemu/types.ts:200](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L200)

Also destroy unreferenced disks bearing this VMID; default false.

***

### purge?

> `optional` **purge?**: `boolean`

Defined in: [src/resources/qemu/types.ts:198](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L198)

Also remove VMID references from backup, replication and HA configuration.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

[`NativeOptions`](NativeOptions.md).[`signal`](NativeOptions.md#signal)
