# Function: storageUploadProgress()

> **storageUploadProgress**(`context`): `BackupProgressEvidence` \| `null`

Defined in: [src/resources/backups/progress.ts:96](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/backups/progress.ts#L96)

Parses native upload worker phase/total bytes, never inventing cp/scp transfer percentages.
SDK-host upload bytes precede this task; the imgcopy worker handles remote import afterwards.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`BackupProgressEvidence` \| `null`
