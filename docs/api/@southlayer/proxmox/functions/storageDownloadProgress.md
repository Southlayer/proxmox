# Function: storageDownloadProgress()

> **storageDownloadProgress**(`context`): [`BackupProgressEvidence`](../type-aliases/BackupProgressEvidence.md) \| `null`

Defined in: [src/resources/backups/progress.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/progress.ts#L128)

Recognizes verified native download/hash/decompression phases; external wget output is not guessed.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

[`BackupProgressEvidence`](../type-aliases/BackupProgressEvidence.md) \| `null`

No percentage or throughput until an independently verified native format supports it.
