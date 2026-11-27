# Interface: StorageChecksum

Defined in: [src/resources/storage/transfer-types.ts:5](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/transfer-types.ts#L5)

Native checksum verification, performed by the Proxmox node.

## Extended by

- [`StorageDownload`](StorageDownload.md)
- [`StorageUpload`](StorageUpload.md)

## Properties

### checksum?

> `optional` **checksum?**: `string`

Defined in: [src/resources/storage/transfer-types.ts:6](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/transfer-types.ts#L6)

Expected hexadecimal file checksum. Prefer SHA-256 or stronger.

***

### checksumAlgorithm?

> `optional` **checksumAlgorithm?**: `"sha256"` \| `"md5"` \| `"sha1"` \| `"sha224"` \| `"sha384"` \| `"sha512"`

Defined in: [src/resources/storage/transfer-types.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/transfer-types.ts#L8)

Native algorithm; required together with checksum. MD5/SHA1 provide no adversarial integrity guarantee.
