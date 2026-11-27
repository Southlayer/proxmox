# Class: GuestAgent

Defined in: [src/resources/guest-agent/agent.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L60)

Lazy native QEMU Guest Agent resources. No installation, polling, guest command
execution or VM start is implicit. Permissions depend on the verified native command.
Transport errors retain safe codes; ambiguous API failures are not mislabeled as
unavailable, stopped or unsupported without reliable evidence.

## Accessors

### files

#### Get Signature

> **get** **files**(): [`GuestFiles`](GuestFiles.md)

Defined in: [src/resources/guest-agent/agent.ts:89](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L89)

Lazy guest-only file API; constructing it performs no I/O.

##### Returns

[`GuestFiles`](GuestFiles.md)

## Methods

### capabilities()

> **capabilities**(`options?`): `Promise`\<[`GuestCapabilities`](../interfaces/GuestCapabilities.md)\>

Defined in: [src/resources/guest-agent/agent.ts:319](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L319)

Reads installed agent version and reported command capabilities; does not cache them.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestCapabilities`](../interfaces/GuestCapabilities.md)\>

***

### cpuStatistics()

> **cpuStatistics**(`options?`): `Promise`\<[`GuestCPUStatistics`](../interfaces/GuestCPUStatistics.md)[]\>

Defined in: [src/resources/guest-agent/agent.ts:62](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L62)

Reads native cumulative guest CPU milliseconds, not a synthesized utilization rate.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestCPUStatistics`](../interfaces/GuestCPUStatistics.md)[]\>

***

### disks()

> **disks**(`options?`): `Promise`\<[`GuestDisk`](../interfaces/GuestDisk.md)[]\>

Defined in: [src/resources/guest-agent/agent.ts:208](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L208)

Lists guest-visible disks; advanced address/SMART fields remain in raw.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestDisk`](../interfaces/GuestDisk.md)[]\>

***

### diskStatistics()

> **diskStatistics**(`options?`): `Promise`\<[`GuestDiskStatistics`](../interfaces/GuestDiskStatistics.md)[]\>

Defined in: [src/resources/guest-agent/agent.ts:71](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L71)

Reads native guest disk counters; no sector-size, byte-rate or capacity assumption is added.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestDiskStatistics`](../interfaces/GuestDiskStatistics.md)[]\>

***

### exec()

> **exec**(`executable`, `args?`, `options?`): `Promise`\<[`GuestExecutionResult`](../interfaces/GuestExecutionResult.md)\>

Defined in: [src/resources/guest-agent/agent.ts:177](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L177)

Starts once and monitors within one overall timeoutMs deadline, including submission; never kills remote execution.

#### Parameters

##### executable

`string`

##### args?

readonly `string`[] = `[]`

##### options?

[`GuestProcessWaitOptions`](../interfaces/GuestProcessWaitOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestExecutionResult`](../interfaces/GuestExecutionResult.md)\>

***

### filesystems()

> **filesystems**(`options?`): `Promise`\<[`GuestFilesystem`](../interfaces/GuestFilesystem.md)[]\>

Defined in: [src/resources/guest-agent/agent.ts:343](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L343)

Lists guest filesystem metadata and optional native byte utilization.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestFilesystem`](../interfaces/GuestFilesystem.md)[]\>

***

### fromPID()

> **fromPID**(`pid`): [`GuestProcess`](GuestProcess.md)

Defined in: [src/resources/guest-agent/agent.ts:116](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L116)

Restores a guest PID handle without verifying liveness; guest restart/PID reuse can invalidate it.

#### Parameters

##### pid

`number`

#### Returns

[`GuestProcess`](GuestProcess.md)

***

### fsFreeze()

> **fsFreeze**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/guest-agent/agent.ts:248](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L248)

Explicit filesystem freeze; caller must arrange thaw/recovery even after local cancellation.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### fsFreezeStatus()

> **fsFreezeStatus**(`options?`): `Promise`\<`"frozen"` \| `"thawed"`\>

Defined in: [src/resources/guest-agent/agent.ts:256](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L256)

Reads native freeze state using the verified POST endpoint.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`"frozen"` \| `"thawed"`\>

***

### fsThaw()

> **fsThaw**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/guest-agent/agent.ts:252](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L252)

Explicitly thaws guest filesystems; never invoked implicitly by other operations.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### fsTrim()

> **fsTrim**(`options?`): `Promise`\<`unknown`\>

Defined in: [src/resources/guest-agent/agent.ts:266](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L266)

Explicitly requests native guest filesystem trim; storage support and privileges are required.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`unknown`\>

***

### hostname()

> **hostname**(`options?`): `Promise`\<[`GuestHostname`](../interfaces/GuestHostname.md)\>

Defined in: [src/resources/guest-agent/agent.ts:327](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L327)

Reads the guest-reported hostname without consulting VM naming configuration.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestHostname`](../interfaces/GuestHostname.md)\>

***

### load()

> **load**(`options?`): `Promise`\<[`GuestLoad`](../interfaces/GuestLoad.md)\>

Defined in: [src/resources/guest-agent/agent.ts:80](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L80)

Reads native load windows; guest OS and QGA version determine their availability and meaning.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestLoad`](../interfaces/GuestLoad.md)\>

***

### memoryBlockInfo()

> **memoryBlockInfo**(`options?`): `Promise`\<\{ `raw`: `Readonly`\<`Record`\<`string`, `unknown`\>\>; `size`: `number`; \}\>

Defined in: [src/resources/guest-agent/agent.ts:224](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L224)

Reads native memory block size in bytes; does not synthesize unavailable information.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<\{ `raw`: `Readonly`\<`Record`\<`string`, `unknown`\>\>; `size`: `number`; \}\>

***

### memoryBlocks()

> **memoryBlocks**(`options?`): `Promise`\<[`GuestOnlineResource`](../interfaces/GuestOnlineResource.md)[]\>

Defined in: [src/resources/guest-agent/agent.ts:215](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L215)

Lists guest memory block online/offline state without changing it.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestOnlineResource`](../interfaces/GuestOnlineResource.md)[]\>

***

### networkInterfaces()

> **networkInterfaces**(`options?`): `Promise`\<[`GuestNetworkInterface`](../interfaces/GuestNetworkInterface.md)[]\>

Defined in: [src/resources/guest-agent/agent.ts:334](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L334)

Lists guest NICs and IPv4/IPv6 addresses; no host networking changes occur.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestNetworkInterface`](../interfaces/GuestNetworkInterface.md)[]\>

***

### osInfo()

> **osInfo**(`options?`): `Promise`\<[`GuestOSInfo`](../interfaces/GuestOSInfo.md)\>

Defined in: [src/resources/guest-agent/agent.ts:323](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L323)

Reads guest OS information, preserving absent and version-specific fields.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestOSInfo`](../interfaces/GuestOSInfo.md)\>

***

### ping()

> **ping**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/guest-agent/agent.ts:309](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L309)

Explicitly probes the agent. Readiness does not imply Cloud-Init/application readiness.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local cancellation; requires VM.GuestAgent.Audit or Unrestricted.

#### Returns

`Promise`\<`void`\>

When native guest-ping succeeds.

#### Throws

For auth, permissions, unavailable agents or transport failure.

***

### setPassword()

> **setPassword**(`options`): `Promise`\<`void`\>

Defined in: [src/resources/guest-agent/agent.ts:270](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L270)

Changes a guest user's password explicitly; PVE performs native Base64 encoding, not the SDK.

#### Parameters

##### options

###### crypted?

`boolean`

True for a supported crypt hash; default false.

###### password

`string`

Sensitive plaintext or crypt hash.

###### signal?

`AbortSignal`

Local cancellation only.

###### username

`string`

Guest account name.

#### Returns

`Promise`\<`void`\>

***

### spawn()

> **spawn**(`executable`, `args?`, `options?`): `Promise`\<[`GuestProcess`](GuestProcess.md)\>

Defined in: [src/resources/guest-agent/agent.ts:126](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L126)

Starts a guest executable with literal arguments; no shell, retry, UPID or host execution.

#### Parameters

##### executable

`string`

Guest executable path/name, never interpreted by the SDK host.

##### args?

readonly `string`[] = `[]`

Literal guest arguments; shell execution requires an explicit shell executable.

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

Local request cancellation. An ambiguous submission must be reconciled.

#### Returns

`Promise`\<[`GuestProcess`](GuestProcess.md)\>

A lazy process handle from the direct native pid response.

***

### time()

> **time**(`options?`): `Promise`\<`number`\>

Defined in: [src/resources/guest-agent/agent.ts:200](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L200)

Reads epoch nanoseconds as a JSON number; values beyond 2^53 have native JSON precision loss.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<`number`\>

***

### timezone()

> **timezone**(`options?`): `Promise`\<[`GuestTimezone`](../interfaces/GuestTimezone.md)\>

Defined in: [src/resources/guest-agent/agent.ts:196](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L196)

Reads guest timezone and UTC offset in seconds.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestTimezone`](../interfaces/GuestTimezone.md)\>

***

### users()

> **users**(`options?`): `Promise`\<[`GuestUser`](../interfaces/GuestUser.md)[]\>

Defined in: [src/resources/guest-agent/agent.ts:189](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L189)

Lists guest sessions with login timestamps in seconds.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestUser`](../interfaces/GuestUser.md)[]\>

***

### vcpus()

> **vcpus**(`options?`): `Promise`\<[`GuestOnlineResource`](../interfaces/GuestOnlineResource.md)[]\>

Defined in: [src/resources/guest-agent/agent.ts:241](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L241)

Lists guest logical processors without enabling or disabling them.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestOnlineResource`](../interfaces/GuestOnlineResource.md)[]\>

***

### waitUntilReady()

> **waitUntilReady**(`options?`): `Promise`\<`void`\>

Defined in: [src/resources/guest-agent/agent.ts:93](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/agent.ts#L93)

Explicit readiness polling. Only transient ping failures are retried, never permission failures.

#### Parameters

##### options?

[`GuestWaitOptions`](../interfaces/GuestWaitOptions.md) = `{}`

#### Returns

`Promise`\<`void`\>
