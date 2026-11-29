# Interface: ProvisioningContext

Defined in: [src/resources/provisioning/execution.ts:12](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L12)

Native task tracking context; does not expose logs or retain sensitive native output.

## Properties

### process

> **process**: (`pid`, `exitCode?`) => `void`

Defined in: [src/resources/provisioning/execution.ts:13](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L13)

Records safe guest PID/exit evidence; never implies local cancellation terminated it.

#### Parameters

##### pid

`number`

##### exitCode?

`number`

#### Returns

`void`

***

### wait

> **wait**: (`task`) => `Promise`\<`void`\>

Defined in: [src/resources/provisioning/execution.ts:17](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L17)

Records a credential-free task reference and explicitly waits for native completion.

#### Parameters

##### task

[`ProxmoxTask`](../../classes/ProxmoxTask.md)

#### Returns

`Promise`\<`void`\>
