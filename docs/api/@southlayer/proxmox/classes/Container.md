# Class: Container

Defined in: [src/resources/lxc/container.ts:47](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L47)

Inert native LXC handle; does not expose an invented Guest Agent.

## Properties

### node

> `readonly` **node**: `string`

Defined in: [src/resources/lxc/container.ts:73](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L73)

Source node; refresh placement after migration.

***

### vmid

> `readonly` **vmid**: `number`

Defined in: [src/resources/lxc/container.ts:74](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L74)

Container identifier.

## Accessors

### backup

#### Get Signature

> **get** **backup**(): [`VMBackup`](VMBackup.md)

Defined in: [src/resources/lxc/container.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L89)

Creates explicit vzdump backup access; no pruning or restore occurs on access.

##### Returns

[`VMBackup`](VMBackup.md)

***

### config

#### Get Signature

> **get** **config**(): [`LXCConfigurationResource`](LXCConfigurationResource.md)

Defined in: [src/resources/lxc/container.ts:53](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L53)

Current/desired/pending configuration access, separate from configure().

##### Returns

[`LXCConfigurationResource`](LXCConfigurationResource.md)

***

### console

#### Get Signature

> **get** **console**(): [`Consoles`](../console/classes/Consoles.md)

Defined in: [src/resources/lxc/container.ts:67](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L67)

Native console creation; caller owns authenticated connection and cleanup.

##### Returns

[`Consoles`](../console/classes/Consoles.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: [src/resources/lxc/container.ts:81](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L81)

Creates native guest firewall access without activating it.

##### Returns

[`Firewall`](Firewall.md)

***

### metrics

#### Get Signature

> **get** **metrics**(): [`ContainerMetrics`](ContainerMetrics.md)

Defined in: [src/resources/lxc/container.ts:57](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L57)

Explicit native historical data access; no collection starts on access.

##### Returns

[`ContainerMetrics`](ContainerMetrics.md)

***

### snapshots

#### Get Signature

> **get** **snapshots**(): [`LXCSnapshots`](LXCSnapshots.md)

Defined in: [src/resources/lxc/container.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L49)

Native disk/config snapshot lifecycle; no RAM-state emulation.

##### Returns

[`LXCSnapshots`](LXCSnapshots.md)

## Methods

### clone()

> **clone**(`vmid`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:164](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L164)

Clones explicitly to an allocated target ID; requires VM.Clone and target allocation privileges.

#### Parameters

##### vmid

`number`

##### options?

[`LXCCloneOptions`](../interfaces/LXCCloneOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### configuration()

> **configuration**(`current?`, `options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/lxc/container.ts:103](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L103)

Reads desired config by default, or active config with current=true; requires VM.Audit.

#### Parameters

##### current?

`boolean` = `false`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### configure()

> **configure**(`config`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/lxc/container.ts:119](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L119)

Updates config synchronously; acceptance does not mean every setting is live.

#### Parameters

##### config

[`LXCConfig`](../interfaces/LXCConfig.md)

##### options?

[`LXCWriteOptions`](../interfaces/LXCWriteOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### delete()

> **delete**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:217](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L217)

Explicitly destroys this container and native owned volumes; requires VM.Allocate.

#### Parameters

##### options

[`ReadOptions`](../interfaces/ReadOptions.md) & `object`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### migrate()

> **migrate**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:186](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L186)

Migrates to an explicit node; stored handles can stale after completion. Requires VM.Migrate.

#### Parameters

##### options

[`LXCMigrateOptions`](../interfaces/LXCMigrateOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/lxc/container.ts:115](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L115)

Reads native pending evidence without inventing restart requirements; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### reboot()

> **reboot**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:148](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L148)

Requests reboot through the native container lifecycle.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### resize()

> **resize**(`disk`, `size`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:202](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L202)

Grows rootfs or a volume mount using native absolute or +relative binary units; never shrinks upstream.

#### Parameters

##### disk

`string`

##### size

`string`

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### resume()

> **resume**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:156](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L156)

Resumes a suspended container.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### shutdown()

> **shutdown**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:144](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L144)

Requests graceful shutdown; does not silently force-stop.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:136](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L136)

Starts the container; requires VM.PowerMgmt.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### status()

> **status**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [src/resources/lxc/container.ts:97](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L97)

Reads host-side utilization and state; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:140](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L140)

Stops the container forcibly; requires VM.PowerMgmt.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### suspend()

> **suspend**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: [src/resources/lxc/container.ts:152](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L152)

Suspends container processes; not a QEMU RAM snapshot.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### template()

> **template**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/lxc/container.ts:160](https://github.com/Southlayer/proxmox/blob/main/src/resources/lxc/container.ts#L160)

Converts a stopped container to a template; native response is synchronous null.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>
