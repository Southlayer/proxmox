# Interface: StorageSettings

Defined in: [src/resources/storage/types.ts:6](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L6)

Shared cluster storage settings, distinct from node-local capacity.

## Properties

### content?

> `optional` **content?**: readonly [`StorageContentType`](../type-aliases/StorageContentType.md)[]

Defined in: [src/resources/storage/types.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L15)

Allowed native content categories.

---

### disable?

> `optional` **disable?**: `boolean`

Defined in: [src/resources/storage/types.ts:19](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L19)

Disable storage use without deleting its content.

---

### id

> **id**: `string`

Defined in: [src/resources/storage/types.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L13)

Explicit native storage identity, not a filesystem path.

---

### maxProtectedBackups?

> `optional` **maxProtectedBackups?**: `number`

Defined in: [src/resources/storage/types.ts:10](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L10)

Maximum protected backups per guest on supported backup backends. Native -1 means unlimited.

---

### nodes?

> `optional` **nodes?**: readonly `string`[]

Defined in: [src/resources/storage/types.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L17)

Restrict availability to these nodes; no discovery is performed.

---

### retention?

> `optional` **retention?**: [`BackupRetention`](BackupRetention.md)

Defined in: [src/resources/storage/types.ts:8](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L8)

Native default backup retention for supported file/PBS backends; does not trigger pruning.
