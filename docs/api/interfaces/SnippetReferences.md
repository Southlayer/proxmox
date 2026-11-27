# Interface: SnippetReferences

Defined in: [src/resources/cloud-init/types.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L35)

Existing snippet references; deploying new content is separate from referencing existing files.

## Properties

### meta?

> `optional` **meta?**: `string`

Defined in: [src/resources/cloud-init/types.ts:41](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L41)

Replaces generated metadata.

---

### network?

> `optional` **network?**: `string`

Defined in: [src/resources/cloud-init/types.ts:39](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L39)

Replaces generated network-data.

---

### user?

> `optional` **user?**: `string`

Defined in: [src/resources/cloud-init/types.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L37)

Replaces automatically generated user-data.

---

### vendor?

> `optional` **vendor?**: `string`

Defined in: [src/resources/cloud-init/types.ts:43](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/types.ts#L43)

Replaces vendor-data where supported by the datasource/guest.
