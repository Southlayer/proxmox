# Class: Qemu

Defined in: [src/resources/qemu/collection.ts:20](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/collection.ts#L20)

Node-local virtual machine collection; all handles are synchronous and inert.

## Constructors

### Constructor

> **new Qemu**(`raw`, `node`, `tasks`): `Qemu`

Defined in: [src/resources/qemu/collection.ts:40](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/collection.ts#L40)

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

Defined in: [src/resources/qemu/collection.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/collection.ts#L72)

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

---

### get()

> **get**(`vmid`): [`VirtualMachine`](VirtualMachine.md)

Defined in: [src/resources/qemu/collection.ts:56](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/collection.ts#L56)

Creates an inert VM handle without proving remote existence.

#### Parameters

##### vmid

`number`

#### Returns

[`VirtualMachine`](VirtualMachine.md)

---

### list()

> **list**(`options?`): `Promise`\<[`VMStatus`](../interfaces/VMStatus.md)[]\>

Defined in: [src/resources/qemu/collection.ts:48](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/collection.ts#L48)

Lists visible VMs on this node; requires VM.Audit per VM.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMStatus`](../interfaces/VMStatus.md)[]\>

---

### restore()

> **restore**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/collection.ts:26](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/collection.ts#L26)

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
