# Interface: StorageDownload

Defined in: [src/resources/storage/transfer-types.ts:12](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L12)

Explicit node-side URL download. URLs are trusted application inputs and can reach the node's network.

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

### compression?

> `optional` **compression?**: `"lzo"` \| `"gz"` \| `"zst"` \| `"bz2"`

Defined in: [src/resources/storage/transfer-types.ts:16](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L16)

Optional native decompression, distinct from HTTP content encoding.

---

### content

> **content**: [`StorageTransferContent`](../type-aliases/StorageTransferContent.md)

Defined in: [src/resources/storage/transfer-types.ts:15](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L15)

Native destination content category.

---

### filename

> **filename**: `string`

Defined in: [src/resources/storage/transfer-types.ts:14](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L14)

Explicit destination filename; native normalization may apply.

---

### url

> **url**: `string`

Defined in: [src/resources/storage/transfer-types.ts:13](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/storage/transfer-types.ts#L13)

Trusted HTTP(S) URL, without embedded credentials or fragment.
