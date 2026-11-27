# Interface: PowerOptions

Defined in: [src/resources/qemu/types.ts:184](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L184)

Remote command timeout, distinct from local request/monitor cancellation.

## Extends

- [`NativeOptions`](NativeOptions.md)

## Properties

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

[`NativeOptions`](NativeOptions.md).[`signal`](NativeOptions.md#signal)

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [src/resources/qemu/types.ts:186](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/types.ts#L186)

Remote timeout in seconds, including zero where supported.
