# Interface: StorageDefinitionInfo

Defined in: [src/resources/storage/types.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L115)

Native storage definition evidence. Raw configuration may contain sensitive settings.

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/storage/types.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L118)

Optimistic concurrency digest, if supplied.

***

### id

> **id**: `string`

Defined in: [src/resources/storage/types.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L116)

Native storage identity.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/storage/types.ts:120](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L120)

Native configuration without fabricated defaults. Treat as sensitive.

***

### type

> **type**: `string`

Defined in: [src/resources/storage/types.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/storage/types.ts#L117)

Native backend, including future unknown types.
