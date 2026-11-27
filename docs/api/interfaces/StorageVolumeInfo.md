# Interface: StorageVolumeInfo

Defined in: [src/resources/storage/node-types.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L29)

Storage content evidence; discovery does not verify recoverability or backup integrity.

## Properties

### approximateSizeBytes?

> `optional` **approximateSizeBytes?**: `number`

Defined in: [src/resources/storage/node-types.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L37)

Backend-specific approximate bytes; not interchangeable with exact size.

---

### createdAt?

> `optional` **createdAt?**: `number`

Defined in: [src/resources/storage/node-types.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L41)

Seconds since Unix epoch.

---

### format

> **format**: `string`

Defined in: [src/resources/storage/node-types.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L31)

Native image/archive format.

---

### guestVolumeType?

> `optional` **guestVolumeType?**: `string`

Defined in: [src/resources/storage/node-types.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L33)

Native guest volume classification, when supplied.

---

### notes?

> `optional` **notes?**: `string`

Defined in: [src/resources/storage/node-types.ts:42](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L42)

Native notes; list endpoints may return only the first line.

---

### protected?

> `optional` **protected?**: `boolean`

Defined in: [src/resources/storage/node-types.ts:44](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L44)

Native protection flag; backup support depends on backend.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/storage/node-types.ts:46](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L46)

Complete evidence including native PBS encryption and verification metadata.

---

### sizeBytes?

> `optional` **sizeBytes?**: `number`

Defined in: [src/resources/storage/node-types.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L35)

Exact native bytes, absent when only approximate size is available.

---

### usedBytes?

> `optional` **usedBytes?**: `number`

Defined in: [src/resources/storage/node-types.ts:39](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L39)

Native used bytes; many backends do not supply useful allocation values.

---

### vmid?

> `optional` **vmid?**: `number`

Defined in: [src/resources/storage/node-types.ts:32](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L32)

Owning guest, when known.

---

### volumeId

> **volumeId**: `string`

Defined in: [src/resources/storage/node-types.ts:30](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L30)

Fully qualified native storage volume ID.
