# Interface: VolumeAttributes

Defined in: [src/resources/storage/node-types.ts:63](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L63)

Full volume attributes, read separately from content discovery.

## Properties

### format

> **format**: `string`

Defined in: [src/resources/storage/node-types.ts:67](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L67)

Native image format.

---

### notes?

> `optional` **notes?**: `string`

Defined in: [src/resources/storage/node-types.ts:68](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L68)

Full notes when supported.

---

### path

> **path**: `string`

Defined in: [src/resources/storage/node-types.ts:64](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L64)

Native backing path; never read locally by the SDK.

---

### protected?

> `optional` **protected?**: `boolean`

Defined in: [src/resources/storage/node-types.ts:69](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L69)

Backup protection, if supported.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/storage/node-types.ts:70](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L70)

Complete native metadata.

---

### sizeBytes

> **sizeBytes**: `number`

Defined in: [src/resources/storage/node-types.ts:65](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L65)

Native exact size in bytes.

---

### usedBytes

> **usedBytes**: `number`

Defined in: [src/resources/storage/node-types.ts:66](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L66)

Native allocated bytes.
