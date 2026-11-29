# Function: provisionVM()

> **provisionVM**(`qemu`, `plan`): [`ProvisioningExecution`](../../classes/ProvisioningExecution.md)

Defined in: [src/resources/provisioning/workflows.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/workflows.ts#L75)

Creates explicit preflight/clone/configuration/storage/init/firewall/start/readiness stages.

## Parameters

### qemu

[`Qemu`](../../classes/Qemu.md)

### plan

[`VMProvisioningPlan`](../../interfaces/VMProvisioningPlan.md)

## Returns

[`ProvisioningExecution`](../../classes/ProvisioningExecution.md)
