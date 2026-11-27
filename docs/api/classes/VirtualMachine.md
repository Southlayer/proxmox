# Class: VirtualMachine

Defined in: [src/resources/qemu/virtual-machine.ts:59](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L59)

Inert node-scoped VM handle. A migration can stale its node; explicitly rediscover through client.qemu.find().
All writes are submitted once. Cancellation stops local waiting, never remote execution.

## Constructors

### Constructor

> **new VirtualMachine**(`scope`): `VirtualMachine`

Defined in: [src/resources/qemu/virtual-machine.ts:111](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L111)

Creates a validated local scope without checking remote existence.

#### Parameters

##### scope

`VmScope`

#### Returns

`VirtualMachine`

## Accessors

### agent

#### Get Signature

> **get** **agent**(): [`GuestAgent`](GuestAgent.md)

Defined in: [src/resources/qemu/virtual-machine.ts:81](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L81)

Returns Guest Agent access lazily without probing or installing the guest service.

##### Returns

[`GuestAgent`](GuestAgent.md)

---

### backup

#### Get Signature

> **get** **backup**(): [`VMBackup`](VMBackup.md)

Defined in: [src/resources/qemu/virtual-machine.ts:62](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L62)

Lazy explicit native backup operations; no backup, pruning or guest stop is implicit.

##### Returns

[`VMBackup`](VMBackup.md)

---

### cloudInit

#### Get Signature

> **get** **cloudInit**(): [`CloudInit`](CloudInit.md)

Defined in: [src/resources/qemu/virtual-machine.ts:87](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L87)

Returns inert native Cloud-Init management without reading configuration or snippets.

##### Returns

[`CloudInit`](CloudInit.md)

---

### config

#### Get Signature

> **get** **config**(): [`VMConfigurationResource`](VMConfigurationResource.md)

Defined in: [src/resources/qemu/virtual-machine.ts:124](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L124)

Lazily creates config access without I/O.

##### Returns

[`VMConfigurationResource`](VMConfigurationResource.md)

---

### disks

#### Get Signature

> **get** **disks**(): [`VMDisks`](VMDisks.md)

Defined in: [src/resources/qemu/virtual-machine.ts:96](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L96)

Creates disk management lazily without listing storage or devices.

##### Returns

[`VMDisks`](VMDisks.md)

---

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/qemu/virtual-machine.ts:72](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L72)

Lazy VM firewall using the existing native VM scope; no guest or firewall activation.

##### Returns

[`Firewall`](Firewall.md)

---

### interfaces

#### Get Signature

> **get** **interfaces**(): [`VMInterfaces`](VMInterfaces.md)

Defined in: [src/resources/qemu/virtual-machine.ts:101](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L101)

Creates NIC management lazily without reading configuration.

##### Returns

[`VMInterfaces`](VMInterfaces.md)

---

### node

#### Get Signature

> **get** **node**(): `string`

Defined in: [src/resources/qemu/virtual-machine.ts:120](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L120)

Source node; immutable even after migration completes.

##### Returns

`string`

---

### snapshots

#### Get Signature

> **get** **snapshots**(): [`VMSnapshots`](VMSnapshots.md)

Defined in: [src/resources/qemu/virtual-machine.ts:106](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L106)

Creates snapshot access lazily; storage capability is checked remotely upon submission.

##### Returns

[`VMSnapshots`](VMSnapshots.md)

---

### vmid

#### Get Signature

> **get** **vmid**(): `number`

Defined in: [src/resources/qemu/virtual-machine.ts:116](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L116)

Stable VM identifier; not proof of remote existence or current node placement.

##### Returns

`number`

## Methods

### clone()

> **clone**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:198](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L198)

Clones a VM/template; a full copy is automatic for ordinary VMs.

#### Parameters

##### options

[`CloneOptions`](../interfaces/CloneOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native clone task, not a pre-resolved destination handle.

#### Throws

For allocation, storage, permission or unknown submission failure.

---

### configure()

> **configure**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/virtual-machine.ts:143](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L143)

Updates desired config without an automatic restart; returns null or a native task.

#### Parameters

##### config

[`VMConfig`](../interfaces/VMConfig.md)

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

---

### delete()

> **delete**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:246](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L246)

Destroys this VM, all owned/used volumes, VM ACLs and firewall rules. Never retried.
Unreferenced-volume destruction and global reference purge require explicit options.

#### Parameters

##### options?

[`DeleteVMOptions`](../interfaces/DeleteVMOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### migrate()

> **migrate**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:228](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L228)

Migrates explicitly; this handle remains scoped to its original node afterwards.

#### Parameters

##### options

[`MigrationOptions`](../interfaces/MigrationOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### reboot()

> **reboot**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:165](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L165)

Explicitly shuts down and starts the guest; the upstream reboot applies pending configuration.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### reset()

> **reset**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:169](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L169)

Hard resets the guest; may lose data and does not provide graceful shutdown semantics.

#### Parameters

##### options?

`NativeOptions` = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### resume()

> **resume**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:190](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L190)

Resumes a paused guest. A guest hibernated to disk is started using start(), per upstream.

#### Parameters

##### options?

`NativeOptions` = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### shutdown()

> **shutdown**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:158](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L158)

Requests graceful shutdown; no forced stop unless forceStop is explicitly true.

#### Parameters

##### options?

[`ShutdownOptions`](../interfaces/ShutdownOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:150](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L150)

Starts the VM; task completion does not establish guest OS readiness. Requires VM.PowerMgmt.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### status()

> **status**(`options?`): `Promise`\<[`VMStatus`](../interfaces/VMStatus.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:129](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L129)

Reads native current power/utilization status; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMStatus`](../interfaces/VMStatus.md)\>

---

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:154](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L154)

Forces immediate power off; may lose guest data. Requires VM.PowerMgmt.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### suspend()

> **suspend**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:173](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L173)

Suspends to RAM or explicitly to disk; hibernation also requires disk/storage privileges.

#### Parameters

##### options?

[`SuspendOptions`](../interfaces/SuspendOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

---

### template()

> **template**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:218](https://github.com/Southlayer/proxmox/blob/4209d6aa1b7a749357f0bc0dc13ce8f957c09f4f/src/resources/qemu/virtual-machine.ts#L218)

Converts a stopped guest and its disks into a template; requires VM.Allocate.

#### Parameters

##### options?

`NativeOptions` = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
