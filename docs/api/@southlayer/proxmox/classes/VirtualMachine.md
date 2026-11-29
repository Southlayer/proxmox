# Class: VirtualMachine

Defined in: [src/resources/qemu/virtual-machine.ts:61](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L61)

Inert node-scoped VM handle. A migration can stale its node; explicitly rediscover through client.qemu.find().
All writes are submitted once. Cancellation stops local waiting, never remote execution.

## Accessors

### agent

#### Get Signature

> **get** **agent**(): [`GuestAgent`](GuestAgent.md)

Defined in: [src/resources/qemu/virtual-machine.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L97)

Returns Guest Agent access lazily without probing or installing the guest service.

##### Returns

[`GuestAgent`](GuestAgent.md)

***

### backup

#### Get Signature

> **get** **backup**(): [`VMBackup`](VMBackup.md)

Defined in: [src/resources/qemu/virtual-machine.ts:78](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L78)

Lazy explicit native backup operations; no backup, pruning or guest stop is implicit.

##### Returns

[`VMBackup`](VMBackup.md)

***

### cloudInit

#### Get Signature

> **get** **cloudInit**(): [`CloudInit`](CloudInit.md)

Defined in: [src/resources/qemu/virtual-machine.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L103)

Returns inert native Cloud-Init management without reading configuration or snippets.

##### Returns

[`CloudInit`](CloudInit.md)

***

### config

#### Get Signature

> **get** **config**(): [`VMConfigurationResource`](VMConfigurationResource.md)

Defined in: [src/resources/qemu/virtual-machine.ts:142](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L142)

Lazily creates config access without I/O.

##### Returns

[`VMConfigurationResource`](VMConfigurationResource.md)

***

### console

#### Get Signature

> **get** **console**(): [`Consoles`](../console/classes/Consoles.md)

Defined in: [src/resources/qemu/virtual-machine.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L73)

Native console creation; caller owns authenticated connection and cleanup.

##### Returns

[`Consoles`](../console/classes/Consoles.md)

***

### disks

#### Get Signature

> **get** **disks**(): [`VMDisks`](VMDisks.md)

Defined in: [src/resources/qemu/virtual-machine.ts:112](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L112)

Creates disk management lazily without listing storage or devices.

##### Returns

[`VMDisks`](VMDisks.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/qemu/virtual-machine.ts:88](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L88)

Lazy VM firewall using the existing native VM scope; no guest or firewall activation.

##### Returns

[`Firewall`](Firewall.md)

***

### interfaces

#### Get Signature

> **get** **interfaces**(): [`VMInterfaces`](VMInterfaces.md)

Defined in: [src/resources/qemu/virtual-machine.ts:117](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L117)

Creates NIC management lazily without reading configuration.

##### Returns

[`VMInterfaces`](VMInterfaces.md)

***

### metrics

#### Get Signature

> **get** **metrics**(): [`VMMetrics`](VMMetrics.md)

Defined in: [src/resources/qemu/virtual-machine.ts:63](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L63)

Explicit native historical data access; no collection starts on access.

##### Returns

[`VMMetrics`](VMMetrics.md)

***

### node

#### Get Signature

> **get** **node**(): `string`

Defined in: [src/resources/qemu/virtual-machine.ts:138](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L138)

Source node; immutable even after migration completes.

##### Returns

`string`

***

### snapshots

#### Get Signature

> **get** **snapshots**(): [`VMSnapshots`](VMSnapshots.md)

Defined in: [src/resources/qemu/virtual-machine.ts:122](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L122)

Creates snapshot access lazily; storage capability is checked remotely upon submission.

##### Returns

[`VMSnapshots`](VMSnapshots.md)

***

### vmid

#### Get Signature

> **get** **vmid**(): `number`

Defined in: [src/resources/qemu/virtual-machine.ts:134](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L134)

Stable VM identifier; not proof of remote existence or current node placement.

##### Returns

`number`

## Methods

### clone()

> **clone**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:216](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L216)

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

Defined in: [src/resources/qemu/virtual-machine.ts:161](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L161)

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

Defined in: [src/resources/qemu/virtual-machine.ts:264](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L264)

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

Defined in: [src/resources/qemu/virtual-machine.ts:246](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L246)

Migrates explicitly; this handle remains scoped to its original node afterwards.

#### Parameters

##### options

[`MigrationOptions`](../interfaces/MigrationOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### reboot()

> **reboot**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:183](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L183)

Explicitly shuts down and starts the guest; the upstream reboot applies pending configuration.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### reset()

> **reset**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:187](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L187)

Hard resets the guest; may lose data and does not provide graceful shutdown semantics.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### resume()

> **resume**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:208](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L208)

Resumes a paused guest. A guest hibernated to disk is started using start(), per upstream.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### shutdown()

> **shutdown**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:176](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L176)

Requests graceful shutdown; no forced stop unless forceStop is explicitly true.

#### Parameters

##### options?

[`ShutdownOptions`](../interfaces/ShutdownOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:168](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L168)

Starts the VM; task completion does not establish guest OS readiness. Requires VM.PowerMgmt.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### status()

> **status**(`options?`): `Promise`\<[`VMStatus`](../interfaces/VMStatus.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:147](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L147)

Reads native current power/utilization status; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`VMStatus`](../interfaces/VMStatus.md)\>

***

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:172](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L172)

Forces immediate power off; may lose guest data. Requires VM.PowerMgmt.

#### Parameters

##### options?

[`PowerOptions`](../interfaces/PowerOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### suspend()

> **suspend**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:191](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L191)

Suspends to RAM or explicitly to disk; hibernation also requires disk/storage privileges.

#### Parameters

##### options?

[`SuspendOptions`](../interfaces/SuspendOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### template()

> **template**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/qemu/virtual-machine.ts:236](https://github.com/Southlayer/proxmox/blob/main/src/resources/qemu/virtual-machine.ts#L236)

Converts a stopped guest and its disks into a template; requires VM.Allocate.

#### Parameters

##### options?

[`NativeOptions`](../interfaces/NativeOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>
