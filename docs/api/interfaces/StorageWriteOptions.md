# Interface: StorageWriteOptions

Defined in: [src/resources/storage/types.ts:122](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L122)

Optional concurrency guard and explicit field removal for native mutations.

## Properties

### delete?

> `optional` **delete?**: readonly `string`[]

Defined in: [src/resources/storage/types.ts:125](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L125)

Explicit native property names to remove on update.

---

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/storage/types.ts:124](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L124)

Native configuration digest.

---

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/resources/storage/types.ts:123](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/types.ts#L123)

Local cancellation; does not roll back native effects.
