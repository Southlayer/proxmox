# Interface: StorageDefinitionInfo

Defined in: [src/resources/storage/types.ts:112](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L112)

Native storage definition evidence. Raw configuration may contain sensitive settings.

## Properties

### digest?

> `optional` **digest?**: `string`

Defined in: [src/resources/storage/types.ts:115](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L115)

Optimistic concurrency digest, if supplied.

***

### id

> **id**: `string`

Defined in: [src/resources/storage/types.ts:113](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L113)

Native storage identity.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/storage/types.ts:117](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L117)

Native configuration without fabricated defaults. Treat as sensitive.

***

### type

> **type**: `string`

Defined in: [src/resources/storage/types.ts:114](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/storage/types.ts#L114)

Native backend, including future unknown types.
