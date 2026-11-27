# Interface: ShutdownOptions

Defined in: [src/resources/qemu/types.ts:177](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L177)

Graceful shutdown settings; forceStop is never enabled implicitly.

## Extends

- `NativeOptions`

## Properties

### forceStop?

> `optional` **forceStop?**: `boolean`

Defined in: [src/resources/qemu/types.ts:181](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L181)

Force power off after graceful shutdown fails; may cause data loss.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

`NativeOptions.signal`

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [src/resources/qemu/types.ts:179](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L179)

Remote shutdown timeout in seconds, distinct from local HTTP timeout.
