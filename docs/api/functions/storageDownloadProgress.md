# Function: storageDownloadProgress()

> **storageDownloadProgress**(`context`): `BackupProgressEvidence` \| `null`

Defined in: [src/resources/backups/progress.ts:128](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/progress.ts#L128)

Recognizes verified native download/hash/decompression phases; external wget output is not guessed.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`BackupProgressEvidence` \| `null`

No percentage or throughput until an independently verified native format supports it.
