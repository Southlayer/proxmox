# Interface: ProvisioningStage

Defined in: [src/resources/provisioning/execution.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L32)

Safe checkpoint evidence, without passwords or guest command output.

## Properties

### code?

> `optional` **code?**: `string`

Defined in: [src/resources/provisioning/execution.ts:38](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L38)

Safe error category.

***

### finishedAt?

> `optional` **finishedAt?**: `number`

Defined in: [src/resources/provisioning/execution.ts:37](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L37)

Wall-clock finish milliseconds.

***

### guestExitCode?

> `optional` **guestExitCode?**: `number`

Defined in: [src/resources/provisioning/execution.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L42)

Native guest exit code, if available.

***

### guestPid?

> `optional` **guestPid?**: `number`

Defined in: [src/resources/provisioning/execution.ts:41](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L41)

Known native guest PID, never a host UPID.

***

### id

> **id**: `string`

Defined in: [src/resources/provisioning/execution.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L33)

Stable stage ID.

***

### outcomeUnknown?

> `optional` **outcomeUnknown?**: `boolean`

Defined in: [src/resources/provisioning/execution.ts:39](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L39)

Remote operation may have executed.

***

### percent?

> `optional` **percent?**: `number` \| `null`

Defined in: [src/resources/provisioning/execution.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L43)

Native parser percentage, not a fabricated universal progress value.

***

### startedAt?

> `optional` **startedAt?**: `number`

Defined in: [src/resources/provisioning/execution.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L36)

Wall-clock start milliseconds.

***

### status

> **status**: `"failed"` \| `"completed"` \| `"running"` \| `"pending"`

Defined in: [src/resources/provisioning/execution.ts:34](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L34)

Local status; never proof of remote rollback.

***

### task?

> `optional` **task?**: [`TaskReference`](TaskReference.md)

Defined in: [src/resources/provisioning/execution.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L40)

Credential-free native operation reference, recorded before monitoring.
