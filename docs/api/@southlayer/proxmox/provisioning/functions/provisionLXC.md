# Function: provisionLXC()

> **provisionLXC**(`lxc`, `plan`): [`ProvisioningExecution`](../../classes/ProvisioningExecution.md)

Defined in: [src/resources/provisioning/index.ts:163](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/index.ts#L163)

Creates a finite LXC create/start execution without hidden cleanup on failure.

## Parameters

### lxc

[`LXC`](../../classes/LXC.md)

### plan

[`LXCProvisioningPlan`](../interfaces/LXCProvisioningPlan.md)

## Returns

[`ProvisioningExecution`](../../classes/ProvisioningExecution.md)
