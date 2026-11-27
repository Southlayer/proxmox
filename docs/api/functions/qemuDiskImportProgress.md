# Function: qemuDiskImportProgress()

> **qemuDiskImportProgress**(`context`): `QemuProgressEvidence` \| `null`

Defined in: [src/resources/qemu/progress.ts:79](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/progress.ts#L79)

Parses import-from copy messages from qmconfig/qmcreate workers.
A worker may import several volumes; transfer percentage is never total operation progress.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`QemuProgressEvidence` \| `null`
