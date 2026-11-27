# Function: qemuDiskImportProgress()

> **qemuDiskImportProgress**(`context`): `QemuProgressEvidence` \| `null`

Defined in: [src/resources/qemu/progress.ts:79](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/progress.ts#L79)

Parses import-from copy messages from qmconfig/qmcreate workers.
A worker may import several volumes; transfer percentage is never total operation progress.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`QemuProgressEvidence` \| `null`
