# Interface: ProvisioningCheckpoint

Defined in: [src/resources/provisioning/execution.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L47)

Application-owned portable checkpoint; desired configurations and credentials are deliberately absent.

## Properties

### executionId

> **executionId**: `string`

Defined in: [src/resources/provisioning/execution.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L49)

Explicit stable run identity; not a persisted scheduler job.

***

### identity

> **identity**: `string`

Defined in: [src/resources/provisioning/execution.ts:50](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L50)

Caller/resource identity bound when execution was constructed.

***

### stages

> **stages**: readonly [`ProvisioningStage`](../../interfaces/ProvisioningStage.md)[]

Defined in: [src/resources/provisioning/execution.ts:51](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L51)

Defensive stage evidence.

***

### version

> **version**: `1`

Defined in: [src/resources/provisioning/execution.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L48)

Checkpoint schema version.
