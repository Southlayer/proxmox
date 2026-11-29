# Interface: ProvisioningStep

Defined in: [src/resources/provisioning/execution.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L22)

Explicit application operation; never retried or implicitly rolled back.

## Properties

### id

> **id**: `string`

Defined in: [src/resources/provisioning/execution.ts:23](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L23)

Unique stable stage ID for application checkpoints.

***

### kind?

> `optional` **kind?**: `"write"` \| `"read"`

Defined in: [src/resources/provisioning/execution.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L24)

Read-only preflight/readiness or explicit mutation; omitted means mutation.

***

### run

> **run**: (`options`, `context`) => `Promise`\<`void`\>

Defined in: [src/resources/provisioning/execution.ts:26](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L26)

Explicit stage side effects; must honor signal.

#### Parameters

##### options

[`ReadOptions`](ReadOptions.md)

##### context

[`ProvisioningContext`](../provisioning/interfaces/ProvisioningContext.md)

#### Returns

`Promise`\<`void`\>
