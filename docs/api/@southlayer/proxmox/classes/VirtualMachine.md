# Class: VirtualMachine

Defined in: [src/resources/qemu/virtual-machine.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L61)

Inert node-scoped VM handle. A migration can stale its node; explicitly rediscover through client.qemu.find().
All writes are submitted once. Cancellation stops local waiting, never remote execution.

## Accessors

### agent

#### Get Signature

> **get** **agent**(): [`GuestAgent`](GuestAgent.md)

Defined in: [src/resources/qemu/virtual-machine.ts:91](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L91)

Returns Guest Agent access lazily without probing or installing the guest service.

##### Returns

[`GuestAgent`](GuestAgent.md)

***

### backup

#### Get Signature

> **get** **backup**(): [`VMBackup`](VMBackup.md)

Defined in: [src/resources/qemu/virtual-machine.ts:72](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L72)

Lazy explicit native backup operations; no backup, pruning or guest stop is implicit.

##### Returns

[`VMBackup`](VMBackup.md)

***

### cloudInit

#### Get Signature

> **get** **cloudInit**(): [`CloudInit`](CloudInit.md)

Defined in: [src/resources/qemu/virtual-machine.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L97)

Returns inert native Cloud-Init management without reading configuration or snippets.

##### Returns

[`CloudInit`](CloudInit.md)

***

### config

#### Get Signature

> **get** **config**(): [`VMConfigurationResource`](VMConfigurationResource.md)

Defined in: [src/resources/qemu/virtual-machine.ts:136](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L136)

Lazily creates config access without I/O.

##### Returns

[`VMConfigurationResource`](VMConfigurationResource.md)

***

### console

#### Get Signature

> **get** **console**(): [`Consoles`](../console/classes/Consoles.md)

Defined in: [src/resources/qemu/virtual-machine.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L67)

Native console creation; caller owns authenticated connection and cleanup.

##### Returns

[`Consoles`](../console/classes/Consoles.md)

***

### disks

#### Get Signature

> **get** **disks**(): [`VMDisks`](VMDisks.md)

Defined in: [src/resources/qemu/virtual-machine.ts:106](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L106)

Creates disk management lazily without listing storage or devices.

##### Returns

[`VMDisks`](VMDisks.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/qemu/virtual-machine.ts:82](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L82)

Lazy VM firewall using the existing native VM scope; no guest or firewall activation.

##### Returns

[`Firewall`](Firewall.md)

***

### interfaces

#### Get Signature

> **get** **interfaces**(): [`VMInterfaces`](VMInterfaces.md)

Defined in: [src/resources/qemu/virtual-machine.ts:111](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L111)

Creates NIC management lazily without reading configuration.

##### Returns

[`VMInterfaces`](VMInterfaces.md)

***

### metrics

#### Get Signature

> **get** **metrics**(): [`Metrics`](../metrics/classes/Metrics.md)

Defined in: [src/resources/qemu/virtual-machine.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L63)

Explicit native historical data access; no collection starts on access.

##### Returns

[`Metrics`](../metrics/classes/Metrics.md)

***

### node

#### Get Signature

> **get** **node**(): `string`

Defined in: [src/resources/qemu/virtual-machine.ts:132](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L132)

Source node; immutable even after migration completes.

##### Returns

`string`

***

### snapshots

#### Get Signature

> **get** **snapshots**(): [`VMSnapshots`](VMSnapshots.md)

Defined in: [src/resources/qemu/virtual-machine.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L116)

Creates snapshot access lazily; storage capability is checked remotely upon submission.

##### Returns

[`VMSnapshots`](VMSnapshots.md)

***

### vmid

#### Get Signature

> **get** **vmid**(): `number`

Defined in: [src/resources/qemu/virtual-machine.ts:128](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L128)

Stable VM identifier; not proof of remote existence or current node placement.

##### Returns

`number`

## Methods

### clone()

> **clone**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:210](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L210)

Clones a VM/template; a full copy is automatic for ordinary VMs.

#### Parameters

##### options

[`CloneOptions`](../interfaces/CloneOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Native clone task, not a pre-resolved destination handle.

#### Throws

For allocation, storage, permission or unknown submission failure.

***

### configure()

> **configure**(`config`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

Defined in: [src/resources/qemu/virtual-machine.ts:155](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L155)

Updates desired config without an automatic restart; returns null or a native task.

#### Parameters

##### config

[`VMConfig`](../interfaces/VMConfig.md)

##### options?

[`ConfigUpdateOptions`](../interfaces/ConfigUpdateOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md) \| `null`\>

***

### delete()

> **delete**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:258](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L258)

Destroys this VM, all owned/used volumes, VM ACLs and firewall rules. Never retried.
Unreferenced-volume destruction and global reference purge require explicit options.

#### Parameters

##### options?

[`DeleteVMOptions`](../interfaces/DeleteVMOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### migrate()

> **migrate**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:240](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L240)

Migrates explicitly; this handle remains scoped to its original node afterwards.

#### Parameters

##### options

[`MigrationOptions`](../interfaces/MigrationOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### reboot()

> **reboot**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:177](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L177)

Explicitly shuts down and starts the guest; the upstream reboot applies pending configuration.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### reset()

> **reset**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:181](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L181)

Hard resets the guest; may lose data and does not provide graceful shutdown semantics.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### resume()

> **resume**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:202](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L202)

Resumes a paused guest. A guest hibernated to disk is started using start(), per upstream.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### shutdown()

> **shutdown**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:170](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L170)

Requests graceful shutdown; no forced stop unless forceStop is explicitly true.

#### Parameters

##### options?

[`ShutdownOptions`](../interfaces/ShutdownOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:162](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L162)

Starts the VM; task completion does not establish guest OS readiness. Requires VM.PowerMgmt.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### status()

> **status**(`options?`): `Promise`\<[`VMStatus`](../interfaces/VMStatus.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:141](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L141)

Reads native current power/utilization status; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMStatus`](../interfaces/VMStatus.md)\>

***

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:166](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L166)

Forces immediate power off; may lose guest data. Requires VM.PowerMgmt.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### suspend()

> **suspend**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:185](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L185)

Suspends to RAM or explicitly to disk; hibernation also requires disk/storage privileges.

#### Parameters

##### options?

[`SuspendOptions`](../interfaces/SuspendOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### template()

> **template**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:230](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L230)

Converts a stopped guest and its disks into a template; requires VM.Allocate.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
