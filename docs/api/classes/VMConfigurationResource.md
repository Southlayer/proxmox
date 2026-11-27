# Class: VMConfigurationResource

Defined in: [src/resources/qemu/configuration.ts:191](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/configuration.ts#L191)

Active/pending configuration access. Writes never restart a VM implicitly.

## Constructors

### Constructor

> **new VMConfigurationResource**(`scope`): `VMConfigurationResource`

Defined in: [src/resources/qemu/configuration.ts:193](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/configuration.ts#L193)

Creates an inert config scope sharing the client's transport and task registry.

#### Parameters

##### scope

`VmScope`

#### Returns

`VMConfigurationResource`

## Methods

### desired()

> **desired**(`options?`): `Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

Defined in: [src/resources/qemu/configuration.ts:205](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/configuration.ts#L205)

Reads the effective desired config (native default includes pending values).

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

***

### get()

> **get**(`options?`): `Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

Defined in: [src/resources/qemu/configuration.ts:195](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/configuration.ts#L195)

Reads active values explicitly using current=1; pending values are excluded.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<[`PendingChange`](../interfaces/PendingChange.md)[]\>

Defined in: [src/resources/qemu/configuration.ts:212](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/configuration.ts#L212)

Reads both active and pending fields, preserving pending deletion flags and absent values.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`PendingChange`](../interfaces/PendingChange.md)[]\>

***

### remove()

> **remove**(`fields`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/configuration.ts:243](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/configuration.ts#L243)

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

Defined in: [src/resources/qemu/configuration.ts:233](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/configuration.ts#L233)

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

Defined in: [src/resources/qemu/configuration.ts:226](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/qemu/configuration.ts#L226)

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
