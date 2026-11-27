# Function: restoreProgress()

> **restoreProgress**(`context`): `BackupProgressEvidence` \| `null`

Defined in: [src/resources/backups/progress.ts:60](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/progress.ts#L60)

Parses verified PBS per-image restoration; unsupported VMA/third-party formats remain unknown.
Native percent is chunk-count progress for one image, not a byte ratio or whole-VM restore.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`BackupProgressEvidence` \| `null`
