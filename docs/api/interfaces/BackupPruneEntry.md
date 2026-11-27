# Interface: BackupPruneEntry

Defined in: [src/resources/backups/types.ts:76](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L76)

Native prune decision for one backup.

## Properties

### createdAt

> **createdAt**: `number`

Defined in: [src/resources/backups/types.ts:80](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L80)

Creation time in Unix seconds.

***

### mark

> **mark**: `string`

Defined in: [src/resources/backups/types.ts:78](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L78)

Native decision; future values are preserved, not treated as deletions.

***

### raw

> **raw**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/backups/types.ts:82](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L82)

Complete native evidence.

***

### type

> **type**: `string`

Defined in: [src/resources/backups/types.ts:79](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L79)

Native guest classification.

***

### vmid?

> `optional` **vmid?**: `number`

Defined in: [src/resources/backups/types.ts:81](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L81)

Owning guest if reported.

***

### volumeId

> **volumeId**: `string`

Defined in: [src/resources/backups/types.ts:77](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/types.ts#L77)

Native backup volume reference.
