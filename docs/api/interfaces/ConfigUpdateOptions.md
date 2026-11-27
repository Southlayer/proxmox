# Interface: ConfigUpdateOptions

Defined in: [src/resources/qemu/types.ts:136](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L136)

Config writes may finish synchronously (null), otherwise return the existing task handle.

## Extends

- `NativeOptions`

## Extended by

- [`CloudInitConfigureOptions`](CloudInitConfigureOptions.md)
- [`MoveDiskOptions`](MoveDiskOptions.md)
- [`RemoveDiskOptions`](RemoveDiskOptions.md)

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/qemu/types.ts:138](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/types.ts#L138)

Expected SHA1 config digest; rejects concurrent changes remotely.

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

`NativeOptions.signal`
