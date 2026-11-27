# Function: backupProgress()

> **backupProgress**(`context`): [`BackupProgressEvidence`](../type-aliases/BackupProgressEvidence.md) \| `null`

Defined in: [src/resources/backups/progress.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/progress.ts#L17)

Parses native QEMU backup transfer evidence without aggregating guest percentages or rounded byte fields.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

[`BackupProgressEvidence`](../type-aliases/BackupProgressEvidence.md) \| `null`

Per-guest phase evidence, or null when this page contains no verified information.
