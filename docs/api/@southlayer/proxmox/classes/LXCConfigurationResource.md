# Class: LXCConfigurationResource

Defined in: [src/resources/lxc/config-resource.ts:42](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L42)

Explicit current/desired/pending configuration reads with synchronous pending reversion.

## Methods

### apply()

> **apply**(`plan`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/lxc/config-resource.ts:102](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L102)

Applies once using native synchronous PUT and digest protection; never restarts or rolls back infrastructure.

#### Parameters

##### plan

[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### applyDetailed()

> **applyDetailed**(`plan`, `options?`): `Promise`\<[`ConfigurationApplication`](../declarative/interfaces/ConfigurationApplication.md)\<`unknown`\>\>

Defined in: [src/resources/lxc/config-resource.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L83)

Returns safe native submission/partial-outcome evidence without treating acknowledgements as convergence.

#### Parameters

##### plan

[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationApplication`](../declarative/interfaces/ConfigurationApplication.md)\<`unknown`\>\>

***

### current()

> **current**(`options?`): `Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

Defined in: [src/resources/lxc/config-resource.ts:143](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L143)

Reads active values explicitly; does not imply every desired change is hot-pluggable.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

***

### diff()

> **diff**(`config`, `options?`): `Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

Defined in: [src/resources/lxc/config-resource.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L49)

Compares only managed desired native fields, preserving omitted configuration.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

##### options?

[`ConfigurationPlanningOptions`](../declarative/interfaces/ConfigurationPlanningOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

***

### get()

> **get**(`options?`): `Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

Defined in: [src/resources/lxc/config-resource.ts:121](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L121)

Reads desired configuration by default, or current with current=true.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<[`LXCPendingChange`](../interfaces/LXCPendingChange.md)[]\>

Defined in: [src/resources/lxc/config-resource.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L147)

Reads pending evidence without inventing restart requirements.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`LXCPendingChange`](../interfaces/LXCPendingChange.md)[]\>

***

### plan()

> **plan**(`config`, `options?`): `Promise`\<[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)\>

Defined in: [src/resources/lxc/config-resource.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L63)

Creates a digest-protected plan for an explicit active/desired/pending comparison view.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

##### options?

[`ConfigurationPlanningOptions`](../declarative/interfaces/ConfigurationPlanningOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)\>

***

### reconcile()

> **reconcile**(`plan`, `options?`): `Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

Defined in: [src/resources/lxc/config-resource.ts:87](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L87)

Re-observes managed drift after submission/failure; never retries, restarts or rolls back infrastructure.

#### Parameters

##### plan

[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

***

### revert()

> **revert**(`keys`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/lxc/config-resource.ts:162](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L162)

Reverts explicitly named pending fields, with optional optimistic concurrency.

#### Parameters

##### keys

readonly `string`[]

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>
