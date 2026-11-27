# Function: backupProgress()

> **backupProgress**(`context`): `BackupProgressEvidence` \| `null`

Defined in: [src/resources/backups/progress.ts:17](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/progress.ts#L17)

Parses native QEMU backup transfer evidence without aggregating guest percentages or rounded byte fields.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`BackupProgressEvidence` \| `null`

Per-guest phase evidence, or null when this page contains no verified information.
