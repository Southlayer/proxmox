# Function: restoreProgress()

> **restoreProgress**(`context`): [`BackupProgressEvidence`](../type-aliases/BackupProgressEvidence.md) \| `null`

Defined in: [src/resources/backups/progress.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/progress.ts#L60)

Parses verified PBS per-image restoration; unsupported VMA/third-party formats remain unknown.
Native percent is chunk-count progress for one image, not a byte ratio or whole-VM restore.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

[`BackupProgressEvidence`](../type-aliases/BackupProgressEvidence.md) \| `null`
