# Interface: VolumeAllocation

Defined in: [src/resources/storage/node-types.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L56)

Explicit image allocation, not attachment to a VM.

## Properties

### filename

> **filename**: `string`

Defined in: [src/resources/storage/node-types.ts:57](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L57)

Backend-specific image filename, without paths.

---

### format?

> `optional` **format?**: `"raw"` \| `"qcow2"` \| `"vmdk"` \| `"subvol"`

Defined in: [src/resources/storage/node-types.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L60)

Native image format.

---

### size

> **size**: `string`

Defined in: [src/resources/storage/node-types.ts:59](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L59)

Native integer KiB or integer M/G binary suffix.

---

### vmid

> **vmid**: `number`

Defined in: [src/resources/storage/node-types.ts:58](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L58)

Existing owning guest ID.
