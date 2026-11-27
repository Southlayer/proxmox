# Interface: StorageStatus

Defined in: [src/resources/storage/node-types.ts:4](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L4)

Node-local backend availability. Thin allocation is not guaranteed physical free capacity.

## Properties

### active?

> `optional` **active?**: `boolean`

Defined in: [src/resources/storage/node-types.ts:10](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L10)

Native accessibility, not an integrity guarantee.

---

### availableBytes?

> `optional` **availableBytes?**: `number`

Defined in: [src/resources/storage/node-types.ts:16](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L16)

Native available capacity in bytes; backend semantics vary.

---

### content

> **content**: readonly `string`[]

Defined in: [src/resources/storage/node-types.ts:7](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L7)

Native content categories, without filtering unknown future values.

---

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/resources/storage/node-types.ts:8](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L8)

Native enabled state, absent when unreported.

---

### id

> **id**: `string`

Defined in: [src/resources/storage/node-types.ts:5](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L5)

Storage identity from the handle or native listing.

---

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/storage/node-types.ts:18](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L18)

Complete native evidence.

---

### shared?

> `optional` **shared?**: `boolean`

Defined in: [src/resources/storage/node-types.ts:12](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L12)

Administrative shared flag, not proof of replication.

---

### totalBytes?

> `optional` **totalBytes?**: `number`

Defined in: [src/resources/storage/node-types.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L14)

Native total capacity in bytes.

---

### type

> **type**: `string`

Defined in: [src/resources/storage/node-types.ts:6](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L6)

Native backend type, including future types.

---

### usedBytes?

> `optional` **usedBytes?**: `number`

Defined in: [src/resources/storage/node-types.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/node-types.ts#L15)

Native used capacity in bytes.
