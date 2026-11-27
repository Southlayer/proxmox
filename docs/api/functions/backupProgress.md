# Function: backupProgress()

> **backupProgress**(`context`): `BackupProgressEvidence` \| `null`

Defined in: [src/resources/backups/progress.ts:17](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/progress.ts#L17)

Parses native QEMU backup transfer evidence without aggregating guest percentages or rounded byte fields.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`BackupProgressEvidence` \| `null`

Per-guest phase evidence, or null when this page contains no verified information.
