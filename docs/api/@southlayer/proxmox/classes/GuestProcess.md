# Class: GuestProcess

Defined in: [src/resources/guest-agent/process.ts:40](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/process.ts#L40)

Guest PID handle, unrelated to UPID tasks; PID reuse/restarts can invalidate it.

## Properties

### pid

> `readonly` **pid**: `number`

Defined in: [src/resources/guest-agent/process.ts:49](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/process.ts#L49)

Guest process identifier; not a UPID.

## Methods

### release()

> **release**(): `void`

Defined in: [src/resources/guest-agent/process.ts:56](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/process.ts#L56)

Releases the shared PID record and invalidates all its local handles; never terminates the guest process.

#### Returns

`void`

***

### status()

> **status**(`options?`): `Promise`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

Defined in: [src/resources/guest-agent/process.ts:60](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/process.ts#L60)

Reads direct native status; output is bounded and already decoded by PVE.

#### Parameters

##### options?

[`ReadOptions`](../interfaces/ReadOptions.md) = `{}`

#### Returns

`Promise`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

***

### wait()

> **wait**(`options?`): `Promise`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

Defined in: [src/resources/guest-agent/process.ts:79](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/process.ts#L79)

Waits locally for exit; default returns nonzero exit codes for caller policy.

#### Parameters

##### options?

[`GuestProcessWaitOptions`](../interfaces/GuestProcessWaitOptions.md) = `{}`

Deadline, cancellation and optional failure rejection.

#### Returns

`Promise`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

Final native exit evidence; missing exit status is not success.

#### Throws

If explicitly requested and exit is nonzero/unknown.

***

### watch()

> **watch**(`options?`): `AsyncGenerator`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>

Defined in: [src/resources/guest-agent/process.ts:65](https://github.com/Southlayer/proxmox/blob/main/src/resources/guest-agent/process.ts#L65)

Explicit sequential monitoring; abort/deadline/iterator exit never terminate the process.

#### Parameters

##### options?

[`GuestWaitOptions`](../interfaces/GuestWaitOptions.md) = `{}`

#### Returns

`AsyncGenerator`\<[`GuestProcessStatus`](../interfaces/GuestProcessStatus.md)\>
