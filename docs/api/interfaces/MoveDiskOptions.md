# Interface: MoveDiskOptions

Defined in: [src/resources/qemu/disks.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L27)

Explicit disk storage move; the original is retained by default.

## Extends

- [`ConfigUpdateOptions`](ConfigUpdateOptions.md)

## Properties

### bwlimit?

> `optional` **bwlimit?**: `number`

Defined in: [src/resources/qemu/disks.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L35)

Bandwidth in KiB/s.

---

### delete?

> `optional` **delete?**: `boolean`

Defined in: [src/resources/qemu/disks.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L31)

Explicitly delete the original volume after a successful copy.

---

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/qemu/types.ts:138](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L138)

Expected SHA1 config digest; rejects concurrent changes remotely.

#### Inherited from

[`ConfigUpdateOptions`](ConfigUpdateOptions.md).[`digest`](ConfigUpdateOptions.md#digest)

---

### format?

> `optional` **format?**: `"raw"` \| `"qcow2"` \| `"vmdk"`

Defined in: [src/resources/qemu/disks.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L33)

Storage-dependent destination format.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

[`ConfigUpdateOptions`](ConfigUpdateOptions.md).[`signal`](ConfigUpdateOptions.md#signal)

---

### storage

> **storage**: `string`

Defined in: [src/resources/qemu/disks.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/disks.ts#L29)

Destination Proxmox storage ID.
