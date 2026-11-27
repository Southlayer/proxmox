# Interface: GuestFileContent\<T\>

Defined in: [src/resources/guest-agent/files.ts:25](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/files.ts#L25)

Bounded guest file contents with native truncation evidence.

## Type Parameters

### T

`T`

## Properties

### bytesRead

> **bytesRead**: `number`

Defined in: [src/resources/guest-agent/files.ts:31](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/files.ts#L31)

Number of decoded bytes returned.

***

### content

> **content**: `T`

Defined in: [src/resources/guest-agent/files.ts:27](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/files.ts#L27)

UTF-8 text or binary bytes, depending on the requested operation.

***

### truncated?

> `optional` **truncated?**: `boolean`

Defined in: [src/resources/guest-agent/files.ts:29](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/guest-agent/files.ts#L29)

Native truncation indication; absence remains undefined.
