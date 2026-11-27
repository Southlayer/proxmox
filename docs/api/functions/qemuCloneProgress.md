# Function: qemuCloneProgress()

> **qemuCloneProgress**(`context`): `QemuProgressEvidence` \| `null`

Defined in: [src/resources/qemu/progress.ts:55](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/progress.ts#L55)

Parses full-clone disk-copy evidence for qmclone tasks, including linked templates with no progress.
Does not aggregate disk percentages, infer disk count, or equate a completed copy with clone success.

## Parameters

### context

[`TaskProgressContext`](../interfaces/TaskProgressContext.md)

One bounded native log page and current task status.

## Returns

`QemuProgressEvidence` \| `null`

Transfer-phase evidence or null; use with task.watch/wait({parser: qemuCloneProgress}).
