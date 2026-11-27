# Interface: CloneOptions

Defined in: [src/resources/qemu/types.ts:141](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L141)

Clone options use native names and units.

## Extends

- `NativeOptions`

## Properties

### bwlimit?

> `optional` **bwlimit?**: `number`

Defined in: [src/resources/qemu/types.ts:161](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L161)

I/O bandwidth limit in KiB/s; zero preserves the native unlimited interpretation.

---

### description?

> `optional` **description?**: `string`

Defined in: [src/resources/qemu/types.ts:147](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L147)

New notes.

---

### format?

> `optional` **format?**: `"raw"` \| `"qcow2"` \| `"vmdk"`

Defined in: [src/resources/qemu/types.ts:159](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L159)

Target image format, storage-dependent.

---

### full?

> `optional` **full?**: `boolean`

Defined in: [src/resources/qemu/types.ts:149](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L149)

Explicit full clone; templates otherwise use native linked-clone semantics.

---

### name?

> `optional` **name?**: `string`

Defined in: [src/resources/qemu/types.ts:145](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L145)

New DNS-style VM name.

---

### newid

> **newid**: `number`

Defined in: [src/resources/qemu/types.ts:143](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L143)

Destination VMID; not atomically reserved by discovery.

---

### pool?

> `optional` **pool?**: `string`

Defined in: [src/resources/qemu/types.ts:155](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L155)

Resource pool for the new VM.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/qemu/requests.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/requests.ts#L25)

Local cancellation only; does not undo a submitted write.

#### Inherited from

`NativeOptions.signal`

---

### snapname?

> `optional` **snapname?**: `string`

Defined in: [src/resources/qemu/types.ts:157](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L157)

Clone from this snapshot.

---

### storage?

> `optional` **storage?**: `string`

Defined in: [src/resources/qemu/types.ts:151](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L151)

Target storage for a full clone.

---

### target?

> `optional` **target?**: `string`

Defined in: [src/resources/qemu/types.ts:153](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/types.ts#L153)

Target node; requires shared source storage.
