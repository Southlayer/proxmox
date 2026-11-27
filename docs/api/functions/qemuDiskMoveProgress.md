# Function: qemuDiskMoveProgress()

> **qemuDiskMoveProgress**(`context`): `QemuProgressEvidence` \| `null`

Defined in: [src/resources/qemu/progress.ts:67](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/progress.ts#L67)

Parses qmmove storage-copy phase logs; cleanup/storage switch remain outside the percentage.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

## Returns

`QemuProgressEvidence` \| `null`

Overall percent null and reliable phasePercent, or null when no transfer evidence exists.
