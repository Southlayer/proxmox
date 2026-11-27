# Interface: CloudInitFileOptions

Defined in: [src/resources/cloud-init/scripts.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/cloud-init/scripts.ts#L12)

Guest file content and permissions; directory paths and reserved SDK paths are rejected.

## Properties

### content

> **content**: `string`

Defined in: [src/resources/cloud-init/scripts.ts:14](https://github.com/Southlayer/proxmox/blob/main/src/resources/cloud-init/scripts.ts#L14)

Exact UTF-8 content, encoded as base64 in generated write_files.

***

### permissions?

> `optional` **permissions?**: `string`

Defined in: [src/resources/cloud-init/scripts.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/cloud-init/scripts.ts#L16)

Four octal digits, default 0644. Executability is explicit.
