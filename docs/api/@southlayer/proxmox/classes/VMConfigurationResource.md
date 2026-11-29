# Class: VMConfigurationResource

Defined in: [src/resources/qemu/configuration.ts:203](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L203)

Active/pending configuration access. Writes never restart a VM implicitly.

## Methods

### apply()

> **apply**(`plan`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/configuration.ts:262](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L262)

Verifies client/resource identity and current digest before one native write. Returned task/null keeps existing native semantics.

#### Parameters

##### plan

[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### applyDetailed()

> **applyDetailed**(`plan`, `options?`): `Promise`\<[`ConfigurationApplication`](../declarative/interfaces/ConfigurationApplication.md)\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>\>

Defined in: [src/resources/qemu/configuration.ts:243](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L243)

Returns safe native submission/partial-outcome evidence without treating acknowledgements as convergence.

#### Parameters

##### plan

[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationApplication`](../declarative/interfaces/ConfigurationApplication.md)\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>\>

***

### desired()

> **desired**(`options?`): `Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

Defined in: [src/resources/qemu/configuration.ts:291](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L291)

Reads the effective desired config (native default includes pending values).

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

***

### diff()

> **diff**(`config`, `options?`): `Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

Defined in: [src/resources/qemu/configuration.ts:209](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L209)

Compares managed desired fields against effective desired native configuration; omitted properties stay unmanaged.

#### Parameters

##### config

[`VMConfig`](../interfaces/VMConfig.md)

##### options?

[`ConfigurationPlanningOptions`](../declarative/interfaces/ConfigurationPlanningOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

***

### get()

> **get**(`options?`): `Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

Defined in: [src/resources/qemu/configuration.ts:281](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L281)

Reads active values explicitly using current=1; pending values are excluded.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<[`PendingChange`](../interfaces/PendingChange.md)[]\>

Defined in: [src/resources/qemu/configuration.ts:298](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L298)

Reads both active and pending fields, preserving pending deletion flags and absent values.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`PendingChange`](../interfaces/PendingChange.md)[]\>

***

### plan()

> **plan**(`config`, `options?`): `Promise`\<[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)\>

Defined in: [src/resources/qemu/configuration.ts:223](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L223)

Creates a digest-protected plan for an explicit active/desired/pending comparison view.

#### Parameters

##### config

[`VMConfig`](../interfaces/VMConfig.md)

##### options?

[`ConfigurationPlanningOptions`](../declarative/interfaces/ConfigurationPlanningOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)\>

***

### reconcile()

> **reconcile**(`plan`, `options?`): `Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

Defined in: [src/resources/qemu/configuration.ts:247](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L247)

Re-observes managed drift after submission/failure; never retries, restarts or rolls back infrastructure.

#### Parameters

##### plan

[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

***

### remove()

> **remove**(`fields`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/configuration.ts:329](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L329)

Removes named configuration fields; disk removal should use the explicit disk API.
Disk fields are rejected here because removing unused disks can destroy volumes.

#### Parameters

##### fields

readonly `string`[]

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### revert()

> **revert**(`fields`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/configuration.ts:319](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L319)

Reverts only named pending fields; does not restore an arbitrary prior active configuration.

#### Parameters

##### fields

readonly `string`[]

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### update()

> **update**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/configuration.ts:312](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L312)

Applies configuration once via the native asynchronous API. May hotplug/allocate storage.

#### Parameters

##### config

[`VMConfig`](../interfaces/VMConfig.md)

Typed native fields or builder snapshot; no automatic remote merge.

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

Expected configuration digest and local cancellation signal.

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

null for synchronous completion, otherwise a shared task handle; no reboot is performed.

#### Throws

For validation, permission, digest conflict or unknown submitted outcome.
