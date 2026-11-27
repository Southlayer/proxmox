# Interface: CreateVMOptions

Defined in: [src/resources/qemu/types.ts:203](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L203)

Create-only placement and cancellation settings.

## Extends

- `NativeOptions`

## Properties

### pool?

> `optional` **pool?**: `string`

Defined in: [src/resources/qemu/types.ts:205](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L205)

Add the VM to an existing resource pool; never creates the pool.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

`NativeOptions.signal`

---

### storage?

> `optional` **storage?**: `string`

Defined in: [src/resources/qemu/types.ts:207](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L207)

Default storage for allocations.
