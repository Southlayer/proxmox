# Function: qemuDiskImportProgress()

> **qemuDiskImportProgress**(`context`): [`QemuProgressEvidence`](../type-aliases/QemuProgressEvidence.md) \| `null`

Defined in: [src/resources/qemu/progress.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/progress.ts#L79)

Parses import-from copy messages from qmconfig/qmcreate workers.
A worker may import several volumes; transfer percentage is never total operation progress.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

[`QemuProgressEvidence`](../type-aliases/QemuProgressEvidence.md) \| `null`
