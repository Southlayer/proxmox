# Function: qemuDiskMoveProgress()

> **qemuDiskMoveProgress**(`context`): [`QemuProgressEvidence`](../type-aliases/QemuProgressEvidence.md) \| `null`

Defined in: [src/resources/qemu/progress.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/progress.ts#L67)

Parses qmmove storage-copy phase logs; cleanup/storage switch remain outside the percentage.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

[`QemuProgressEvidence`](../type-aliases/QemuProgressEvidence.md) \| `null`

Overall percent null and reliable phasePercent, or null when no transfer evidence exists.
