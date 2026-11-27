# Class: CloudInit

Defined in: [src/resources/cloud-init/resource.ts:61](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L61)

Inert native Cloud-Init resource. Configuration acceptance does not prove guest initialization.

## Constructors

### Constructor

> **new CloudInit**(`scope`): `CloudInit`

Defined in: [src/resources/cloud-init/resource.ts:63](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L63)

Shares VM transport, configuration digest and task lifecycle; performs no I/O.

#### Parameters

##### scope

`VmScope`

#### Returns

`CloudInit`

## Methods

### attachDrive()

> **attachDrive**(`slot`, `storage`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/cloud-init/resource.ts:188](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L188)

Allocates/attaches a Cloud-Init drive only to a vacant slot, guarded by the native digest.

#### Parameters

##### slot

`` `scsi${number}` `` \| `` `sata${number}` `` \| `` `ide${number}` `` \| `` `virtio${number}` ``

##### storage

`string`

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### configure()

> **configure**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/cloud-init/resource.ts:71](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L71)

Applies decoded native settings without regenerating, booting or restarting a VM.

#### Parameters

##### config

[`NativeCloudInitConfig`](../interfaces/NativeCloudInitConfig.md) \| [`CloudInitConfiguration`](../interfaces/CloudInitConfiguration.md)

Native settings; existing user snippets require explicit replacement acknowledgement.

##### options?

[`CloudInitConfigureOptions`](../interfaces/CloudInitConfigureOptions.md) = `{}`

Digest/local cancellation and explicit user-data replacement consent.

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

null for synchronous native completion, otherwise a shared configuration task.

#### Throws

For validation, privileges, digest conflicts or unknown write outcome.

***

### detachDrive()

> **detachDrive**(`slot`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/cloud-init/resource.ts:205](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L205)

Verifies and detaches a Cloud-Init slot using a digest; rejects unrelated disks and never force-deletes volumes.

#### Parameters

##### slot

`` `scsi${number}` `` \| `` `sata${number}` `` \| `` `ide${number}` `` \| `` `virtio${number}` ``

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### dump()

> **dump**(`type`, `options?`): `Promise`\<`string`\>

Defined in: [src/resources/cloud-init/resource.ts:152](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L152)

Dumps automatically generated user/network/meta text, not the content of a custom snippet.
Password masking depends on VM.Config.Cloudinit; metadata may be denied when a password is set.

#### Parameters

##### type

`"network"` \| `"meta"` \| `"user"`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`string`\>

***

### getConfig()

> **getConfig**(`options?`): `Promise`\<[`CloudInitReadConfiguration`](../interfaces/CloudInitReadConfiguration.md)\>

Defined in: [src/resources/cloud-init/resource.ts:118](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L118)

Reads active native Cloud-Init fields and digest; password values may be masked by Proxmox.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CloudInitReadConfiguration`](../interfaces/CloudInitReadConfiguration.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<[`CloudInitPendingChange`](../interfaces/CloudInitPendingChange.md)[]\>

Defined in: [src/resources/cloud-init/resource.ts:141](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L141)

Compares generated image values with pending Cloud-Init values; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`CloudInitPendingChange`](../interfaces/CloudInitPendingChange.md)[]\>

***

### regenerate()

> **regenerate**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/cloud-init/resource.ts:177](https://github.com/Southlayer/proxmox/blob/75d8c6ad334389c73ff0a965525be9bc17a8c9c2/src/resources/cloud-init/resource.ts#L177)

Regenerates the image synchronously; requires VM.Config.Cloudinit. Returns no UPID.
Does not re-run Cloud-Init in an initialized guest or prove guest success.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
