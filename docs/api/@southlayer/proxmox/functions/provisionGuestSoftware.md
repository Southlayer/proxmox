# Function: provisionGuestSoftware()

> **provisionGuestSoftware**(`vm`, `recipe`, `options?`): [`ProvisioningExecution`](../classes/ProvisioningExecution.md)

Defined in: [src/resources/provisioning/recipes.ts:32](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/recipes.ts#L32)

Builds native guest-agent stages without starting the VM, downloading scripts or granting permissions.

## Parameters

### vm

[`VirtualMachine`](../classes/VirtualMachine.md)

### recipe

[`GuestInstallationRecipe`](../provisioning/interfaces/GuestInstallationRecipe.md)

### options?

[`GuestInstallationOptions`](../provisioning/interfaces/GuestInstallationOptions.md) = `{}`

## Returns

[`ProvisioningExecution`](../classes/ProvisioningExecution.md)
