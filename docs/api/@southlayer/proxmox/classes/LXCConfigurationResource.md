# Class: LXCConfigurationResource

Defined in: [src/resources/lxc/config-resource.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L36)

Explicit current/desired/pending configuration reads with synchronous pending reversion.

## Methods

### apply()

> **apply**(`plan`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/lxc/config-resource.ts:58](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L58)

Applies once using native synchronous PUT and digest protection; never restarts or rolls back infrastructure.

#### Parameters

##### plan

[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### current()

> **current**(`options?`): `Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

Defined in: [src/resources/lxc/config-resource.ts:99](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L99)

Reads active values explicitly; does not imply every desired change is hot-pluggable.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

***

### diff()

> **diff**(`config`, `options?`): `Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

Defined in: [src/resources/lxc/config-resource.ts:43](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L43)

Compares only managed desired native fields, preserving omitted configuration.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationChange`](../declarative/interfaces/ConfigurationChange.md)[]\>

***

### get()

> **get**(`options?`): `Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

Defined in: [src/resources/lxc/config-resource.ts:77](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L77)

Reads desired configuration by default, or current with current=true.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<[`LXCPendingChange`](../interfaces/LXCPendingChange.md)[]\>

Defined in: [src/resources/lxc/config-resource.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L103)

Reads pending evidence without inventing restart requirements.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`LXCPendingChange`](../interfaces/LXCPendingChange.md)[]\>

***

### plan()

> **plan**(`config`, `options?`): `Promise`\<[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)\>

Defined in: [src/resources/lxc/config-resource.ts:48](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L48)

Creates a read-only native digest plan without treating containers as QEMU guests.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ConfigurationPlan`](../declarative/classes/ConfigurationPlan.md)\>

***

### revert()

> **revert**(`keys`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/lxc/config-resource.ts:118](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L118)

Reverts explicitly named pending fields, with optional optimistic concurrency.

#### Parameters

##### keys

readonly `string`[]

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>
