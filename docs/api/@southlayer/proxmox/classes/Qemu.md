# Class: Qemu

Defined in: [src/resources/qemu/collection.ts:22](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L22)

Node-local virtual machine collection; all handles are synchronous and inert.

## Constructors

### Constructor

> **new Qemu**(`raw`, `node`, `tasks`): `Qemu`

Defined in: [src/resources/qemu/collection.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L47)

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

## Methods

### create()

> **create**(`vmid`, `config?`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/collection.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L79)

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

Defined in: [src/resources/qemu/collection.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L63)

Creates an inert VM handle without proving remote existence.

#### Parameters

##### vmid

`number`

#### Returns

[`VirtualMachine`](VirtualMachine.md)

***

### list()

> **list**(`options?`): `Promise`\<[`VMStatus`](../interfaces/VMStatus.md)[]\>

Defined in: [src/resources/qemu/collection.ts:55](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L55)

Lists visible VMs on this node; requires VM.Audit per VM.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMStatus`](../interfaces/VMStatus.md)[]\>

***

### provision()

> **provision**(`plan`): [`ProvisioningExecution`](ProvisioningExecution.md)

Defined in: [src/resources/qemu/collection.ts:24](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L24)

Creates an explicit demand-driven provisioning execution; no write is issued until wait().

#### Parameters

##### plan

[`VMProvisioningPlan`](../provisioning/interfaces/VMProvisioningPlan.md)

#### Returns

[`ProvisioningExecution`](ProvisioningExecution.md)

***

### restore()

> **restore**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/collection.ts:33](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/collection.ts#L33)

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
