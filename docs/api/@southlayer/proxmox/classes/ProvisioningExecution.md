# Class: ProvisioningExecution

Defined in: [src/resources/provisioning/execution.ts:70](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L70)

Demand-driven single execution; caller owns checkpoint persistence and reconciliation.

## Constructors

### Constructor

> **new ProvisioningExecution**(`steps`, `identity?`): `ProvisioningExecution`

Defined in: [src/resources/provisioning/execution.ts:84](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L84)

Captures a finite validated sequence without executing it or starting timers.

#### Parameters

##### steps

readonly [`ProvisioningStep`](../interfaces/ProvisioningStep.md)[]

##### identity?

[`ProvisioningIdentity`](../provisioning/interfaces/ProvisioningIdentity.md) = `{}`

#### Returns

`ProvisioningExecution`

## Methods

### checkpoint()

> **checkpoint**(): [`ProvisioningCheckpoint`](../provisioning/interfaces/ProvisioningCheckpoint.md)

Defined in: [src/resources/provisioning/execution.ts:120](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L120)

Returns portable safe evidence; applications retain the desired plan separately.

#### Returns

[`ProvisioningCheckpoint`](../provisioning/interfaces/ProvisioningCheckpoint.md)

***

### continue()

> **continue**(`checkpoint`, `verification`): `ProvisioningExecution`

Defined in: [src/resources/provisioning/execution.ts:129](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L129)

Creates a new inert attempt requiring actual identity/stage reconciliation before any operation; never resumes automatically.

#### Parameters

##### checkpoint

[`ProvisioningCheckpoint`](../provisioning/interfaces/ProvisioningCheckpoint.md)

##### verification

[`ProvisioningReconciliation`](../provisioning/interfaces/ProvisioningReconciliation.md)

#### Returns

`ProvisioningExecution`

***

### preflight()

> **preflight**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/provisioning/execution.ts:174](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L174)

Explicitly runs only read-only leading validation stages; never marks mutations complete or reserves resources.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>

***

### snapshot()

> **snapshot**(): readonly [`ProvisioningStage`](../interfaces/ProvisioningStage.md)[]

Defined in: [src/resources/provisioning/execution.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L116)

Returns defensive local stage snapshots without replaying interrupted operations.

#### Returns

readonly [`ProvisioningStage`](../interfaces/ProvisioningStage.md)[]

***

### wait()

> **wait**(`options?`): `Promise`\<readonly [`ProvisioningStage`](../interfaces/ProvisioningStage.md)[]\>

Defined in: [src/resources/provisioning/execution.ts:194](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L194)

Executes once; later calls share the same result/failure and never replay writes.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<readonly [`ProvisioningStage`](../interfaces/ProvisioningStage.md)[]\>

***

### withPreflight()

> **withPreflight**(`id`, `verify`): `ProvisioningExecution`

Defined in: [src/resources/provisioning/execution.ts:161](https://github.com/Southlayer/proxmox/blob/main/src/resources/provisioning/execution.ts#L161)

Prepends explicit read-only placement/capability verification to an unstarted execution, without reserving or mutating infrastructure.

#### Parameters

##### id

`string`

##### verify

(`options`) => `Promise`\<`void`\>

#### Returns

`ProvisioningExecution`
