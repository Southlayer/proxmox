# Interface: PowerOptions

Defined in: [src/resources/qemu/types.ts:184](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L184)

Remote command timeout, distinct from local request/monitor cancellation.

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

### timeout?

> `optional` **timeout?**: `number`

Defined in: [src/resources/qemu/types.ts:186](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L186)

Remote timeout in seconds, including zero where supported.
