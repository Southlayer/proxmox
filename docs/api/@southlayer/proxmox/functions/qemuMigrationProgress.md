# Function: qemuMigrationProgress()

> **qemuMigrationProgress**(`context`): [`QemuProgressEvidence`](../type-aliases/QemuProgressEvidence.md) \| `null`

Defined in: [src/resources/qemu/progress.ts:92](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/progress.ts#L92)

Identifies verified live migration memory-transfer evidence without inventing a percentage.
QemuMigrate.pm transferred VM-state can exceed RAM due to retransmitted dirty pages;
rendered totals are rounded. No ratio, ETA or exact byte counter is inferred.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

[`QemuProgressEvidence`](../type-aliases/QemuProgressEvidence.md) \| `null`
