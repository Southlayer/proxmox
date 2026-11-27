# Function: restoreProgress()

> **restoreProgress**(`context`): `BackupProgressEvidence` \| `null`

Defined in: [src/resources/backups/progress.ts:60](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/progress.ts#L60)

Parses verified PBS per-image restoration; unsupported VMA/third-party formats remain unknown.
Native percent is chunk-count progress for one image, not a byte ratio or whole-VM restore.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`BackupProgressEvidence` \| `null`
