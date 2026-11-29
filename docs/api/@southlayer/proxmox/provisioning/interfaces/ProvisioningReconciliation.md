# Interface: ProvisioningReconciliation

Defined in: [src/resources/provisioning/execution.ts:54](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L54)

Explicit read-only reconciliation decisions; an unknown outcome must remain blocked.

## Properties

### reconcile

> **reconcile**: (`stage`, `options`) => `Promise`\<`"completed"` \| `"blocked"` \| `"not-submitted"`\>

Defined in: [src/resources/provisioning/execution.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L59)

Verifies every stage, even locally completed ones; not-submitted explicitly authorizes its first/reconciled submission.

#### Parameters

##### stage

[`ProvisioningStage`](../../interfaces/ProvisioningStage.md)

##### options

[`ReadOptions`](../../interfaces/ReadOptions.md)

#### Returns

`Promise`\<`"completed"` \| `"blocked"` \| `"not-submitted"`\>

***

### verifyIdentity

> **verifyIdentity**: (`checkpoint`, `options`) => `Promise`\<`boolean`\>

Defined in: [src/resources/provisioning/execution.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L55)

Verifies resource/cluster identity against actual observations before any continuation.

#### Parameters

##### checkpoint

[`ProvisioningCheckpoint`](ProvisioningCheckpoint.md)

##### options

[`ReadOptions`](../../interfaces/ReadOptions.md)

#### Returns

`Promise`\<`boolean`\>
