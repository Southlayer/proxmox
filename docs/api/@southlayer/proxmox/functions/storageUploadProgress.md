# Function: storageUploadProgress()

> **storageUploadProgress**(`context`): [`BackupProgressEvidence`](../type-aliases/BackupProgressEvidence.md) \| `null`

Defined in: [src/resources/backups/progress.ts:96](https://github.com/Southlayer/proxmox/blob/main/src/resources/backups/progress.ts#L96)

Parses native upload worker phase/total bytes, never inventing cp/scp transfer percentages.
SDK-host upload bytes precede this task; the imgcopy worker handles remote import afterwards.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

[`BackupProgressEvidence`](../type-aliases/BackupProgressEvidence.md) \| `null`
