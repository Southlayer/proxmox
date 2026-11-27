# Function: storageDownloadProgress()

> **storageDownloadProgress**(`context`): `BackupProgressEvidence` \| `null`

Defined in: [src/resources/backups/progress.ts:128](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/progress.ts#L128)

Recognizes verified native download/hash/decompression phases; external wget output is not guessed.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`BackupProgressEvidence` \| `null`

No percentage or throughput until an independently verified native format supports it.
