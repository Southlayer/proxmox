# Interface: SnippetWriteRequest

Defined in: [src/resources/cloud-init/snippets.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L25)

Explicit application-controlled deployment request; content is sensitive and must never be logged.

## Properties

### content

> **content**: `string`

Defined in: [src/resources/cloud-init/snippets.ts:35](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L35)

Bounded document text, never implicitly parsed or executed.

---

### kind

> **kind**: [`SnippetKind`](../type-aliases/SnippetKind.md)

Defined in: [src/resources/cloud-init/snippets.ts:33](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L33)

Cloud-Init document family.

---

### name

> **name**: `string`

Defined in: [src/resources/cloud-init/snippets.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L31)

SDK-generated exclusive basename; providers must not overwrite existing files.

---

### node

> **node**: `string`

Defined in: [src/resources/cloud-init/snippets.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L27)

Proxmox node requiring access to the file.

---

### signal

> **signal**: `AbortSignal`

Defined in: [src/resources/cloud-init/snippets.ts:37](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L37)

Combined local cancellation/client close signal.

---

### storage

> **storage**: `string`

Defined in: [src/resources/cloud-init/snippets.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/cloud-init/snippets.ts#L29)

Explicit destination snippets-capable storage ID.
