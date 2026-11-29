# Interface: ProvisioningStep

Defined in: [src/resources/provisioning/execution.ts:8](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L8)

Explicit application operation; never retried or implicitly rolled back.

## Properties

### id

> **id**: `string`

Defined in: [src/resources/provisioning/execution.ts:9](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L9)

Unique stable stage ID for application checkpoints.

***

### run

> **run**: (`options`) => `Promise`\<`void`\>

Defined in: [src/resources/provisioning/execution.ts:10](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L10)

Explicit stage side effects; must honor signal.

#### Parameters

##### options

[`ReadOptions`](ReadOptions.md)

#### Returns

`Promise`\<`void`\>
