# Class: Qemu

Defined in: [src/resources/qemu/collection.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L22)

Node-local virtual machine collection; all handles are synchronous and inert.

## Constructors

### Constructor

> **new Qemu**(`raw`, `node`, `tasks`): `Qemu`

Defined in: [src/resources/qemu/collection.ts:59](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L59)

Composes existing native/task access without network activity or polling.

#### Parameters

##### raw

[`RawApi`](RawApi.md)

##### node

`string`

##### tasks

() => [`Tasks`](Tasks.md)

#### Returns

`Qemu`

## Accessors

### nodeName

#### Get Signature

> **get** **nodeName**(): `string`

Defined in: [src/resources/qemu/collection.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L24)

Native node identity for explicit provisioning scope checks.

##### Returns

`string`

## Methods

### assertVmidAvailable()

> **assertVmidAvailable**(`vmid`, `options?`): `Promise`\<`number`\>

Defined in: [src/resources/qemu/collection.ts:28](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L28)

Checks global ACL-visible VMID availability; native creation remains authoritative and non-atomic.

#### Parameters

##### vmid

`number`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`number`\>

***

### create()

> **create**(`vmid`, `config?`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/collection.ts:91](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L91)

Creates a VM without implicit start/overwrite. May allocate disks/network resources.

#### Parameters

##### vmid

`number`

Explicit destination ID; allocation is not an atomic reservation.

##### config?

[`VMConfig`](../interfaces/VMConfig.md) = `{}`

Typed native configuration or a builder snapshot.

##### options?

[`CreateVMOptions`](../interfaces/CreateVMOptions.md) = `{}`

Pool/storage placement and local cancellation.

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native create task; requires VM.Allocate and relevant storage/network privileges.

***

### get()

> **get**(`vmid`): [`VirtualMachine`](VirtualMachine.md)

Defined in: [src/resources/qemu/collection.ts:75](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L75)

Creates an inert VM handle without proving remote existence.

#### Parameters

##### vmid

`number`

#### Returns

[`VirtualMachine`](VirtualMachine.md)

***

### list()

> **list**(`options?`): `Promise`\<[`VMStatus`](../interfaces/VMStatus.md)[]\>

Defined in: [src/resources/qemu/collection.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L67)

Lists visible VMs on this node; requires VM.Audit per VM.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMStatus`](../interfaces/VMStatus.md)[]\>

***

### provision()

> **provision**(`plan`): [`ProvisioningExecution`](ProvisioningExecution.md)

Defined in: [src/resources/qemu/collection.ts:36](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L36)

Creates an explicit demand-driven provisioning execution; no write is issued until wait().

#### Parameters

##### plan

[`VMProvisioningPlan`](../interfaces/VMProvisioningPlan.md)

#### Returns

[`ProvisioningExecution`](ProvisioningExecution.md)

***

### restore()

> **restore**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/collection.ts:45](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L45)

Explicitly restores a backup to this node. Never starts the guest or overwrites without overwrite:true.

#### Parameters

##### config

[`RestoreVMConfiguration`](../interfaces/RestoreVMConfiguration.md)

Target VMID, qualified backup volume and native placement settings.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation; remote restore may continue after cancellation.

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native restore task; successful task completion does not certify backup integrity.
