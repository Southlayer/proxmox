# Interface: StorageUpload

Defined in: [src/resources/storage/transfer-types.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L20)

Explicit local-file upload; the SDK never executes or interprets file contents.

## Extends

- [`StorageChecksum`](StorageChecksum.md)

## Properties

### checksum?

> `optional` **checksum?**: `string`

Defined in: [src/resources/storage/transfer-types.ts:6](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L6)

Expected hexadecimal file checksum. Prefer SHA-256 or stronger.

#### Inherited from

[`StorageChecksum`](StorageChecksum.md).[`checksum`](StorageChecksum.md#checksum)

---

### checksumAlgorithm?

> `optional` **checksumAlgorithm?**: `"sha256"` \| `"md5"` \| `"sha1"` \| `"sha224"` \| `"sha384"` \| `"sha512"`

Defined in: [src/resources/storage/transfer-types.ts:8](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L8)

Native algorithm; required together with checksum. MD5/SHA1 provide no adversarial integrity guarantee.

#### Inherited from

[`StorageChecksum`](StorageChecksum.md).[`checksumAlgorithm`](StorageChecksum.md#checksumalgorithm)

---

### content

> **content**: [`StorageTransferContent`](../type-aliases/StorageTransferContent.md)

Defined in: [src/resources/storage/transfer-types.ts:26](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L26)

Native supported content category.

---

### filename

> **filename**: `string`

Defined in: [src/resources/storage/transfer-types.ts:25](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L25)

Destination filename, independent from the host file path.

---

### maxBytes?

> `optional` **maxBytes?**: `number`

Defined in: [src/resources/storage/transfer-types.ts:27](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L27)

Maximum input bytes; default 16 GiB. This bounds total transfer, not a memory allocation.

---

### overwrite

> **overwrite**: `true`

Defined in: [src/resources/storage/transfer-types.ts:22](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L22)

Required acknowledgement: native upload unconditionally replaces an existing destination filename.

---

### path

> **path**: `string`

Defined in: [src/resources/storage/transfer-types.ts:24](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L24)

Trusted application-controlled local file path; never accept arbitrary tenant paths.
