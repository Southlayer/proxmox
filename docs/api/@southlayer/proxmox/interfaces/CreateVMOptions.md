# Interface: CreateVMOptions

Defined in: [src/resources/qemu/types.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L203)

Create-only placement and cancellation settings.

## Extends

- [`NativeOptions`](NativeOptions.md)

## Properties

### pool?

> `optional` **pool?**: `string`

Defined in: [src/resources/qemu/types.ts:205](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L205)

Add the VM to an existing resource pool; never creates the pool.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

[`NativeOptions`](NativeOptions.md).[`signal`](NativeOptions.md#signal)

***

### storage?

> `optional` **storage?**: `string`

Defined in: [src/resources/qemu/types.ts:207](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L207)

Default storage for allocations.
