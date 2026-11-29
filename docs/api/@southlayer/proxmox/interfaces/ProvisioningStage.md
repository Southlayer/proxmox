# Interface: ProvisioningStage

Defined in: [src/resources/provisioning/execution.ts:15](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L15)

Safe checkpoint evidence, without payloads, passwords or guest command output.

## Properties

### code?

> `optional` **code?**: `string`

Defined in: [src/resources/provisioning/execution.ts:21](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L21)

Stable error code only.

***

### finishedAt?

> `optional` **finishedAt?**: `number`

Defined in: [src/resources/provisioning/execution.ts:20](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L20)

Finish wall-clock milliseconds.

***

### id

> **id**: `string`

Defined in: [src/resources/provisioning/execution.ts:16](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L16)

Stable stage ID.

***

### outcomeUnknown?

> `optional` **outcomeUnknown?**: `boolean`

Defined in: [src/resources/provisioning/execution.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L22)

Submitted remote operation may have executed.

***

### startedAt?

> `optional` **startedAt?**: `number`

Defined in: [src/resources/provisioning/execution.ts:19](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L19)

Start wall-clock milliseconds.

***

### status

> **status**: `"failed"` \| `"completed"` \| `"running"` \| `"pending"`

Defined in: [src/resources/provisioning/execution.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L17)

Local execution status, not a claim of remote rollback.
