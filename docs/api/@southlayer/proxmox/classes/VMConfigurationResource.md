# Class: VMConfigurationResource

Defined in: [src/resources/qemu/configuration.ts:191](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L191)

Active/pending configuration access. Writes never restart a VM implicitly.

## Methods

### desired()

> **desired**(`options?`): `Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

Defined in: [src/resources/qemu/configuration.ts:207](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L207)

Reads the effective desired config (native default includes pending values).

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

***

### get()

> **get**(`options?`): `Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

Defined in: [src/resources/qemu/configuration.ts:197](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L197)

Reads active values explicitly using current=1; pending values are excluded.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMConfiguration`](../interfaces/VMConfiguration.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<[`PendingChange`](../interfaces/PendingChange.md)[]\>

Defined in: [src/resources/qemu/configuration.ts:214](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L214)

Reads both active and pending fields, preserving pending deletion flags and absent values.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`PendingChange`](../interfaces/PendingChange.md)[]\>

***

### remove()

> **remove**(`fields`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/configuration.ts:245](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L245)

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

Defined in: [src/resources/qemu/configuration.ts:235](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L235)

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

Defined in: [src/resources/qemu/configuration.ts:228](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/configuration.ts#L228)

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
