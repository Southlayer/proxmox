# Function: provisionLXC()

> **provisionLXC**(`lxc`, `plan`): [`ProvisioningExecution`](../../classes/ProvisioningExecution.md)

Defined in: [src/resources/provisioning/workflows.ts:266](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/workflows.ts#L266)

Creates a finite native LXC template-create or clone/configure/start workflow, never destructive rollback.

## Parameters

### lxc

[`LXC`](../../classes/LXC.md)

### plan

[`LXCProvisioningPlan`](../../interfaces/LXCProvisioningPlan.md)

## Returns

[`ProvisioningExecution`](../../classes/ProvisioningExecution.md)
