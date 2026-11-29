# Function: provisionVM()

> **provisionVM**(`qemu`, `plan`): [`ProvisioningExecution`](../../classes/ProvisioningExecution.md)

Defined in: [src/resources/provisioning/index.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L83)

Creates a finite clone/configure/start execution; tasks are awaited before dependent writes.

## Parameters

### qemu

[`Qemu`](../../classes/Qemu.md)

### plan

[`VMProvisioningPlan`](../interfaces/VMProvisioningPlan.md)

## Returns

[`ProvisioningExecution`](../../classes/ProvisioningExecution.md)
