# Class: ProvisioningExecution

Defined in: [src/resources/provisioning/execution.ts:25](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L25)

Demand-driven single execution; caller owns checkpoint persistence and reconciliation.

## Constructors

### Constructor

> **new ProvisioningExecution**(`steps`): `ProvisioningExecution`

Defined in: [src/resources/provisioning/execution.ts:30](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L30)

Captures a finite, validated sequence without executing it or starting timers.

#### Parameters

##### steps

readonly [`ProvisioningStep`](../interfaces/ProvisioningStep.md)[]

#### Returns

`ProvisioningExecution`

## Methods

### snapshot()

> **snapshot**(): readonly [`ProvisioningStage`](../interfaces/ProvisioningStage.md)[]

Defined in: [src/resources/provisioning/execution.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L49)

Returns bounded defensive checkpoint snapshots; never restarts an interrupted stage.

#### Returns

readonly [`ProvisioningStage`](../interfaces/ProvisioningStage.md)[]

***

### wait()

> **wait**(`options?`): `Promise`\<readonly [`ProvisioningStage`](../interfaces/ProvisioningStage.md)[]\>

Defined in: [src/resources/provisioning/execution.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L53)

Executes once in order; subsequent calls share the same result/failure and never replay writes.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<readonly [`ProvisioningStage`](../interfaces/ProvisioningStage.md)[]\>
