# Interface: DeleteVMOptions

Defined in: [src/resources/qemu/types.ts:196](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L196)

Explicit destructive VM deletion settings.

## Extends

- `NativeOptions`

## Properties

### destroy-unreferenced-disks?

> `optional` **destroy-unreferenced-disks?**: `boolean`

Defined in: [src/resources/qemu/types.ts:200](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L200)

Also destroy unreferenced disks bearing this VMID; default false.

---

### purge?

> `optional` **purge?**: `boolean`

Defined in: [src/resources/qemu/types.ts:198](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L198)

Also remove VMID references from backup, replication and HA configuration.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

`NativeOptions.signal`
