# Interface: ProvisioningIdentity

Defined in: [src/resources/provisioning/execution.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L65)

Optional caller-owned identity for reconstruction with independently retained plans.

## Properties

### executionId?

> `optional` **executionId?**: `string`

Defined in: [src/resources/provisioning/execution.ts:66](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L66)

Stable application run ID, defaults to a random UUID.

***

### identity?

> `optional` **identity?**: `string`

Defined in: [src/resources/provisioning/execution.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L67)

Explicit resource identity, defaults to generic application workflow.
