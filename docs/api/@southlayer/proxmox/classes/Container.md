# Class: Container

Defined in: src/resources/lxc/container.ts:43

Inert native LXC handle; does not expose an invented Guest Agent.

## Properties

### node

> `readonly` **node**: `string`

Defined in: src/resources/lxc/container.ts:47

Source node; refresh placement after migration.

***

### vmid

> `readonly` **vmid**: `number`

Defined in: src/resources/lxc/container.ts:48

Container identifier.

## Accessors

### backup

#### Get Signature

> **get** **backup**(): [`VMBackup`](VMBackup.md)

Defined in: src/resources/lxc/container.ts:63

Creates explicit vzdump backup access; no pruning or restore occurs on access.

##### Returns

[`VMBackup`](VMBackup.md)

***

### firewall

#### Get Signature

> **get** **firewall**(): [`Firewall`](Firewall.md)

Defined in: src/resources/lxc/container.ts:55

Creates native guest firewall access without activating it.

##### Returns

[`Firewall`](Firewall.md)

## Methods

### clone()

> **clone**(`vmid`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/lxc/container.ts:138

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

Defined in: src/resources/lxc/container.ts:77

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

Defined in: src/resources/lxc/container.ts:93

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

Defined in: src/resources/lxc/container.ts:191

Explicitly destroys this container and native owned volumes; requires VM.Allocate.

#### Parameters

##### options

[`ReadOptions`](../interfaces/ReadOptions.md) & `object`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### migrate()

> **migrate**(`options`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/lxc/container.ts:160

Migrates to an explicit node; stored handles can stale after completion. Requires VM.Migrate.

#### Parameters

##### options

[`LXCMigrateOptions`](../interfaces/LXCMigrateOptions.md)

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### pending()

> **pending**(`options?`): `Promise`\<`unknown`\>

Defined in: src/resources/lxc/container.ts:89

Reads native pending evidence without inventing restart requirements; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### reboot()

> **reboot**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/lxc/container.ts:122

Requests reboot through the native container lifecycle.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### resize()

> **resize**(`disk`, `size`, `options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/lxc/container.ts:176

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

Defined in: src/resources/lxc/container.ts:130

Resumes a suspended container.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### shutdown()

> **shutdown**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/lxc/container.ts:118

Requests graceful shutdown; does not silently force-stop.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### start()

> **start**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/lxc/container.ts:110

Starts the container; requires VM.PowerMgmt.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### status()

> **status**(`options?`): `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: src/resources/lxc/container.ts:71

Reads host-side utilization and state; requires VM.Audit.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### stop()

> **stop**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/lxc/container.ts:114

Stops the container forcibly; requires VM.PowerMgmt.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### suspend()

> **suspend**(`options?`): `Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

Defined in: src/resources/lxc/container.ts:126

Suspends container processes; not a QEMU RAM snapshot.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`ProxmoxTask`](ProxmoxTask.md)\>

***

### template()

> **template**(`options?`): `Promise`\<`unknown`\>

Defined in: src/resources/lxc/container.ts:134

Converts a stopped container to a template; native response is synchronous null.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>
