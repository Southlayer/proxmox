# Interface: GuestFileContent\<T\>

Defined in: [src/resources/guest-agent/files.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/files.ts#L25)

Bounded guest file contents with native truncation evidence.

## Type Parameters

### T

`T`

## Properties

### bytesRead

> **bytesRead**: `number`

Defined in: [src/resources/guest-agent/files.ts:31](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/files.ts#L31)

Number of decoded bytes returned.

---

### content

> **content**: `T`

Defined in: [src/resources/guest-agent/files.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/files.ts#L27)

UTF-8 text or binary bytes, depending on the requested operation.

---

### truncated?

> `optional` **truncated?**: `boolean`

Defined in: [src/resources/guest-agent/files.ts:29](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/guest-agent/files.ts#L29)

Native truncation indication; absence remains undefined.
