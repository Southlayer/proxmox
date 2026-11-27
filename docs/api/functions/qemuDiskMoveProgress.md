# Function: qemuDiskMoveProgress()

> **qemuDiskMoveProgress**(`context`): `QemuProgressEvidence` \| `null`

Defined in: [src/resources/qemu/progress.ts:67](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/progress.ts#L67)

Parses qmmove storage-copy phase logs; cleanup/storage switch remain outside the percentage.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`QemuProgressEvidence` \| `null`

Overall percent null and reliable phasePercent, or null when no transfer evidence exists.
