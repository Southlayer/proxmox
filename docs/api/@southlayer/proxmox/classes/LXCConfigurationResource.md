# Class: LXCConfigurationResource

Defined in: [src/resources/lxc/config-resource.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L28)

Explicit current/desired/pending configuration reads with synchronous pending reversion.

## Methods

### current()

> **current**(`options?`): `Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

Defined in: [src/resources/lxc/config-resource.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L57)

Reads active values explicitly; does not imply every desired change is hot-pluggable.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

***

### get()

> **get**(`options?`): `Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

Defined in: [src/resources/lxc/config-resource.ts:35](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L35)

Reads desired configuration by default, or current with current=true.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<[`LXCConfiguration`](../interfaces/LXCConfiguration.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<[`LXCPendingChange`](../interfaces/LXCPendingChange.md)[]\>

Defined in: [src/resources/lxc/config-resource.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L61)

Reads pending evidence without inventing restart requirements.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`LXCPendingChange`](../interfaces/LXCPendingChange.md)[]\>

***

### revert()

> **revert**(`keys`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/lxc/config-resource.ts:76](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/config-resource.ts#L76)

Reverts explicitly named pending fields, with optional optimistic concurrency.

#### Parameters

##### keys

readonly `string`[]

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) & `object` = `{}`

#### Returns

`Promise`\<`unknown`\>
