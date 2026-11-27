# Interface: SuspendOptions

Defined in: [src/resources/qemu/types.ts:189](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L189)

Suspend to RAM by default; hibernation consumes storage when explicitly requested.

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

### statestorage?

> `optional` **statestorage?**: `string`

Defined in: [src/resources/qemu/types.ts:193](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L193)

Storage for hibernation state; requires todisk.

---

### todisk?

> `optional` **todisk?**: `boolean`

Defined in: [src/resources/qemu/types.ts:191](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L191)

Suspend to disk rather than RAM.
