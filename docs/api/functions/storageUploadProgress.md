# Function: storageUploadProgress()

> **storageUploadProgress**(`context`): `BackupProgressEvidence` \| `null`

Defined in: [src/resources/backups/progress.ts:96](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/backups/progress.ts#L96)

Parses native upload worker phase/total bytes, never inventing cp/scp transfer percentages.
SDK-host upload bytes precede this task; the imgcopy worker handles remote import afterwards.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`BackupProgressEvidence` \| `null`
