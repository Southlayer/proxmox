# Class: VirtualMachine

Defined in: [src/resources/qemu/virtual-machine.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L62)

Inert node-scoped VM handle. A migration can stale its node; explicitly rediscover through client.qemu.find().
All writes are submitted once. Cancellation stops local waiting, never remote execution.

## Accessors

### agent

#### Get Signature

> **get** **agent**(): [`GuestAgent`](GuestAgent.md)

Defined in: [src/resources/qemu/virtual-machine.ts:102](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L102)

Returns Guest Agent access lazily without probing or installing the guest service.

##### Returns

[`GuestAgent`](GuestAgent.md)

***

### backup

#### Get Signature

> **get** **backup**(): [`VMBackup`](VMBackup.md)

Defined in: [src/resources/qemu/virtual-machine.ts:83](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L83)

Lazy explicit native backup operations; no backup, pruning or guest stop is implicit.

##### Returns

[`VMBackup`](VMBackup.md)

***

### cloudInit

#### Get Signature

> **get** **cloudInit**(): [`CloudInit`](CloudInit.md)

Defined in: [src/resources/qemu/virtual-machine.ts:108](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L108)

Returns inert native Cloud-Init management without reading configuration or snippets.

##### Returns

[`CloudInit`](CloudInit.md)

***

### config

#### Get Signature

> **get** **config**(): [`VMConfigurationResource`](VMConfigurationResource.md)

Defined in: [src/resources/qemu/virtual-machine.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L147)

Lazily creates config access without I/O.

##### Returns

[`VMConfigurationResource`](VMConfigurationResource.md)

***

### console

#### Get Signature

> **get** **console**(): [`Consoles`](../console/classes/Consoles.md)

Defined in: [src/resources/qemu/virtual-machine.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L78)

Native console creation; caller owns authenticated connection and cleanup.

##### Returns

[`Consoles`](../console/classes/Consoles.md)

***

### disks

#### Get Signature

> **get** **disks**(): [`VMDisks`](VMDisks.md)

Defined in: [src/resources/qemu/virtual-machine.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L117)

Creates disk management lazily without listing storage or devices.

##### Returns

[`VMDisks`](VMDisks.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/qemu/virtual-machine.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L93)

Lazy VM firewall using the existing native VM scope; no guest or firewall activation.

##### Returns

[`Firewall`](Firewall.md)

***

### interfaces

#### Get Signature

> **get** **interfaces**(): [`VMInterfaces`](VMInterfaces.md)

Defined in: [src/resources/qemu/virtual-machine.ts:122](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L122)

Creates NIC management lazily without reading configuration.

##### Returns

[`VMInterfaces`](VMInterfaces.md)

***

### metrics

#### Get Signature

> **get** **metrics**(): [`VMMetrics`](VMMetrics.md)

Defined in: [src/resources/qemu/virtual-machine.ts:68](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L68)

Explicit native historical data access; no collection starts on access.

##### Returns

[`VMMetrics`](VMMetrics.md)

***

### node

#### Get Signature

> **get** **node**(): `string`

Defined in: [src/resources/qemu/virtual-machine.ts:143](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L143)

Source node; immutable even after migration completes.

##### Returns

`string`

***

### passthrough

#### Get Signature

> **get** **passthrough**(): [`VMPassthrough`](VMPassthrough.md)

Defined in: [src/resources/qemu/virtual-machine.ts:64](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L64)

Explicit guest hardware assignment; access never configures the host.

##### Returns

[`VMPassthrough`](VMPassthrough.md)

***

### snapshots

#### Get Signature

> **get** **snapshots**(): [`VMSnapshots`](VMSnapshots.md)

Defined in: [src/resources/qemu/virtual-machine.ts:127](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L127)

Creates snapshot access lazily; storage capability is checked remotely upon submission.

##### Returns

[`VMSnapshots`](VMSnapshots.md)

***

### vmid

#### Get Signature

> **get** **vmid**(): `number`

Defined in: [src/resources/qemu/virtual-machine.ts:139](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L139)

Stable VM identifier; not proof of remote existence or current node placement.

##### Returns

`number`

## Methods

### clone()

> **clone**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:221](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L221)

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

Defined in: [src/resources/qemu/virtual-machine.ts:166](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L166)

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

Defined in: [src/resources/qemu/virtual-machine.ts:269](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L269)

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

Defined in: [src/resources/qemu/virtual-machine.ts:251](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L251)

Migrates explicitly; this handle remains scoped to its original node afterwards.

#### Parameters

##### options

[`MigrationOptions`](../interfaces/MigrationOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### reboot()

> **reboot**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:188](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L188)

Explicitly shuts down and starts the guest; the upstream reboot applies pending configuration.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### reset()

> **reset**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:192](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L192)

Hard resets the guest; may lose data and does not provide graceful shutdown semantics.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### resume()

> **resume**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:213](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L213)

Resumes a paused guest. A guest hibernated to disk is started using start(), per upstream.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### shutdown()

> **shutdown**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:181](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L181)

Requests graceful shutdown; no forced stop unless forceStop is explicitly true.

#### Parameters

##### options?

[`ShutdownOptions`](../interfaces/ShutdownOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:173](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L173)

Starts the VM; task completion does not establish guest OS readiness. Requires VM.PowerMgmt.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### status()

> **status**(`options?`): `Promise`\<[`VMStatus`](../interfaces/VMStatus.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:152](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L152)

Reads native current power/utilization status; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMStatus`](../interfaces/VMStatus.md)\>

***

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:177](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L177)

Forces immediate power off; may lose guest data. Requires VM.PowerMgmt.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### suspend()

> **suspend**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:196](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L196)

Suspends to RAM or explicitly to disk; hibernation also requires disk/storage privileges.

#### Parameters

##### options?

[`SuspendOptions`](../interfaces/SuspendOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### template()

> **template**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:241](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L241)

Converts a stopped guest and its disks into a template; requires VM.Allocate.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
